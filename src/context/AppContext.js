import React, {createContext, useContext, useEffect, useState} from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import * as db from '../db/database';
import {light, darkTheme, CATEGORIES, setCustomCategories} from '../theme';
import {initNotify, checkBudgets} from '../utils/helpers';
import {isBioAvailable, promptBio} from '../utils/biometrics';

const Ctx = createContext();
export const useApp = () => useContext(Ctx);

export function AppProvider({children}) {
  const [ready, setReady] = useState(false);
  const [pin, setPin] = useState(null);
  const [unlocked, setUnlocked] = useState(false);
  const [dark, setDark] = useState(false);
  const [txns, setTxns] = useState([]);
  const [budgets, setBudgets] = useState({});
  const [custom, setCustom] = useState([]);
  const [bioEnabled, setBioEnabled] = useState(false);
  const [bioAvailable, setBioAvailable] = useState(false);

  const refresh = async () => {
    const [t, b, c] = await Promise.all([db.getTransactions(), db.getBudgets(), db.getCategories()]);
    setCustomCategories(c); // register first so catOf() works during the next render
    setCustom(c);
    setTxns(t);
    setBudgets(b);
    return {t, b};
  };

  useEffect(() => {
    (async () => {
      await db.initDb();
      setPin(await AsyncStorage.getItem('pin'));
      setDark((await AsyncStorage.getItem('dark')) === '1');
      const avail = await isBioAvailable();
      setBioAvailable(avail);
      setBioEnabled(avail && (await AsyncStorage.getItem('bio')) === '1');
      await refresh();
      await initNotify();
      setReady(true);
    })();
  }, []);

  const value = {
    ready, unlocked, hasPin: !!pin, dark, txns, budgets, bioEnabled, bioAvailable,
    categories: [...CATEGORIES, ...custom],
    t: dark ? darkTheme : light,
    setupPin: async p => { await AsyncStorage.setItem('pin', p); setPin(p); setUnlocked(true); },
    unlock: p => { const ok = p === pin; if (ok) setUnlocked(true); return ok; },
    unlockBio: async () => { const ok = await promptBio(); if (ok) setUnlocked(true); return ok; },
    // Turning biometrics ON requires one successful scan, so the user knows it works.
    toggleBio: async on => {
      if (on && !(await promptBio('Confirm to enable biometric unlock'))) return false;
      await AsyncStorage.setItem('bio', on ? '1' : '0');
      setBioEnabled(on);
      return true;
    },
    lock: () => setUnlocked(false),
    toggleDark: async () => { await AsyncStorage.setItem('dark', dark ? '0' : '1'); setDark(!dark); },
    saveTxn: async txn => {
      txn.id ? await db.updateTransaction(txn) : await db.addTransaction(txn);
      const {t, b} = await refresh();
      if (txn.type === 'expense') checkBudgets(t, b, txn.category);
    },
    removeTxn: async id => { await db.deleteTransaction(id); await refresh(); },
    setBudget: async (cat, limit) => { await db.saveBudget(cat, limit); await refresh(); },
    addCategory: async cat => { await db.addCategory(cat); await refresh(); },
    updateCategory: async (oldName, cat) => { await db.updateCategory(oldName, cat); await refresh(); },
    removeCategory: async name => { await db.deleteCategory(name); await refresh(); },
  };
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}