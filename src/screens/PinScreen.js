import React, {useState, useEffect} from 'react';
import {View, Text, TouchableOpacity} from 'react-native';
import {useApp} from '../context/AppContext';
import Icon from '../components/Icon';

export default function PinScreen() {
  const {hasPin, setupPin, unlock, unlockBio, bioEnabled, t} = useApp();
  const [pin, setPin] = useState('');
  const [first, setFirst] = useState(null);
  const [msg, setMsg] = useState('');
  const showBio = hasPin && bioEnabled;

  // Ask for fingerprint/face as soon as the lock screen appears; the PIN keypad stays as fallback.
  useEffect(() => { if (showBio) unlockBio(); }, []); // eslint-disable-line

  const press = d => {
    const p = (pin + d).slice(0, 4);
    setPin(p); setMsg('');
    if (p.length < 4) return;
    setTimeout(() => {
      if (hasPin) { if (!unlock(p)) { setMsg('Incorrect PIN. Try again.'); setPin(''); } }
      else if (!first) { setFirst(p); setPin(''); }
      else if (first === p) setupPin(p);
      else { setFirst(null); setPin(''); setMsg("PINs didn't match. Start again."); }
    }, 120);
  };
  const title = hasPin ? 'Welcome back' : first ? 'Confirm your PIN' : 'Create your PIN';
  const sub = hasPin ? (showBio ? 'Use biometrics or enter your PIN' : 'Enter your 4-digit PIN to unlock') : 'Protect your finances with a 4-digit PIN';
  const keys = ['1', '2', '3', '4', '5', '6', '7', '8', '9', showBio ? 'bio' : '', '0', 'del'];

  return (
    <View style={{flex: 1, backgroundColor: t.bg, alignItems: 'center', justifyContent: 'center', padding: 24}}>
      <View style={{width: 72, height: 72, borderRadius: 24, backgroundColor: t.primary, alignItems: 'center', justifyContent: 'center'}}>
        <Icon name="lock" size={32} color="#fff" />
      </View>
      <Text style={{color: t.text, fontSize: 24, fontWeight: '800', marginTop: 20}}>{title}</Text>
      <Text style={{color: t.sub, marginTop: 6}}>{sub}</Text>
      <View style={{flexDirection: 'row', marginVertical: 30}}>
        {[0, 1, 2, 3].map(i => (
          <View key={i} style={{width: 16, height: 16, borderRadius: 8, marginHorizontal: 10,
            backgroundColor: i < pin.length ? t.primary : 'transparent', borderWidth: 2, borderColor: i < pin.length ? t.primary : t.border}} />
        ))}
      </View>
      <Text style={{color: t.expense, height: 20, marginBottom: 10}}>{msg}</Text>
      <View style={{flexDirection: 'row', flexWrap: 'wrap', width: 270, justifyContent: 'center'}}>
        {keys.map((k, i) => (
          <TouchableOpacity key={i} disabled={!k} activeOpacity={0.6}
            onPress={() => (k === 'del' ? setPin(pin.slice(0, -1)) : k === 'bio' ? unlockBio() : press(k))}
            style={{width: 74, height: 74, margin: 6, borderRadius: 37, alignItems: 'center', justifyContent: 'center',
              backgroundColor: k ? t.card : 'transparent', borderWidth: k ? 1 : 0, borderColor: t.border}}>
            {k === 'del' ? <Icon name="backspace" color={t.text} />
              : k === 'bio' ? <Icon name="fingerprint" color={t.primary} size={30} />
              : <Text style={{color: t.text, fontSize: 26, fontWeight: '600'}}>{k}</Text>}
          </TouchableOpacity>
        ))}
      </View>
    </View>
  );
}