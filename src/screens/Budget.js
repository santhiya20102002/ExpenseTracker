import React, {useState} from 'react';
import {ScrollView, View, TextInput} from 'react-native';
import {useApp} from '../context/AppContext';
import useKeyboard from '../utils/useKeyboard';
import {Card, Txt, Progress, CatIcon} from '../ui';
import Icon from '../components/Icon';
import {money, inMonth} from '../utils/helpers';

function Row({label, k, spent, overall}) {
  const {budgets, setBudget, t} = useApp();
  const [v, setV] = useState(budgets[k] ? String(budgets[k]) : '');
  const limit = budgets[k] || 0;
  const pct = limit ? (spent / limit) * 100 : 0;
  return (
    <Card>
      <View style={{flexDirection: 'row', alignItems: 'center'}}>
        {overall
          ? <View style={{width: 44, height: 44, borderRadius: 18, backgroundColor: t.soft, alignItems: 'center', justifyContent: 'center'}}><Icon name="target" color={t.primary} /></View>
          : <CatIcon cat={k} />}
        <View style={{flex: 1, marginLeft: 12}}>
          <Txt bold size={15}>{label}</Txt>
          <Txt sub size={12}>{limit ? `${money(spent)} spent` : 'No limit set'}</Txt>
        </View>
        <View style={{flexDirection: 'row', alignItems: 'center', backgroundColor: t.bg, borderRadius: 10, paddingHorizontal: 10}}>
          <Txt sub>₹</Txt>
          <TextInput value={v} onChangeText={setV} keyboardType="number-pad" placeholder="Limit" placeholderTextColor={t.sub}
            onEndEditing={() => setBudget(k, parseFloat(v) || 0)}
            style={{color: t.text, width: 80, textAlign: 'right', paddingVertical: 8, fontWeight: '600'}} />
        </View>
      </View>
      {limit > 0 && (<><Progress pct={pct} /><Txt sub size={12} style={{marginTop: 6}}>{Math.round(pct)}% of {money(limit)}</Txt></>)}
    </Card>
  );
}

export default function Budget() {
  const {txns, t, categories} = useApp();
  const kb = useKeyboard();
  const exp = inMonth(txns).filter(x => x.type === 'expense');
  const by = c => exp.filter(x => x.category === c).reduce((s, x) => s + x.amount, 0);
  return (
    <ScrollView style={{backgroundColor: t.bg}} contentContainerStyle={{padding: 20, paddingBottom: 40 + kb}} keyboardShouldPersistTaps="handled">
      <Txt sub style={{marginBottom: 14}}>Set monthly limits. You'll be notified at 80% and 100%. Tap outside the box to save.</Txt>
      <Row overall label="Overall budget" k="TOTAL" spent={exp.reduce((s, x) => s + x.amount, 0)} />
      <Txt sub bold style={{marginVertical: 6}}>BY CATEGORY</Txt>
      {categories.filter(c => c.kind !== 'income').map(c => <Row key={c.name} label={c.name} k={c.name} spent={by(c.name)} />)}
    </ScrollView>
  );
}