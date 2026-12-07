import React, {useState} from 'react';
import {ScrollView, View, Share} from 'react-native';
import {useApp} from '../context/AppContext';
import {Card, Txt, Segmented, BarChart, Donut, Btn, Empty} from '../ui';
import {catOf} from '../theme';
import {money, sum, inMonth, toCsv, toISO} from '../utils/helpers';

const DAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

export default function Analytics() {
  const {txns, t} = useApp();
  const [mode, setMode] = useState('weekly');
  const expenses = txns.filter(x => x.type === 'expense');
  const now = new Date();
  const data = [];
  if (mode === 'weekly') {
    for (let i = 6; i >= 0; i--) {
      const d = new Date(now); d.setDate(d.getDate() - i);
      const key = toISO(d);
      data.push({label: DAYS[d.getDay()], value: expenses.filter(x => x.date === key).reduce((s, x) => s + x.amount, 0)});
    }
  } else {
    for (let i = 5; i >= 0; i--) {
      const d = new Date(now.getFullYear(), now.getMonth() - i, 15);
      const key = toISO(d).slice(0, 7);
      data.push({label: d.toLocaleString('en', {month: 'short'}), value: expenses.filter(x => x.date.startsWith(key)).reduce((s, x) => s + x.amount, 0)});
    }
  }
  const periodTotal = data.reduce((s, d) => s + d.value, 0);

  const m = inMonth(txns);
  const total = sum(m, 'expense'), income = sum(m, 'income');
  const cats = {};
  m.filter(x => x.type === 'expense').forEach(x => (cats[x.category] = (cats[x.category] || 0) + x.amount));
  const sorted = Object.entries(cats).sort((a, b) => b[1] - a[1]);
  const rate = income ? Math.round(((income - total) / income) * 100) : 0;
  const Row = ({l, v, c}) => (
    <View style={{flexDirection: 'row', justifyContent: 'space-between', paddingVertical: 7}}>
      <Txt sub>{l}</Txt><Txt bold style={c ? {color: c} : null}>{v}</Txt>
    </View>
  );
  return (
    <ScrollView style={{backgroundColor: t.bg}} contentContainerStyle={{padding: 20, paddingBottom: 40}}>
      <Segmented value={mode} onChange={setMode} options={[{key: 'weekly', label: 'Weekly'}, {key: 'monthly', label: 'Monthly'}]} />
      <Card>
        <Txt sub>{mode === 'weekly' ? 'Last 7 days' : 'Last 6 months'}</Txt>
        <Txt bold size={26} style={{marginBottom: 14}}>{money(periodTotal)}</Txt>
        <BarChart data={data} />
      </Card>
      <Card>
        <Txt bold size={16} style={{marginBottom: 14}}>Spending by category</Txt>
        {sorted.length ? (
          <View style={{flexDirection: 'row', alignItems: 'center'}}>
            <Donut total={total} label="This month" data={sorted.map(([c, v]) => ({label: c, value: v, color: catOf(c).color}))} />
            <View style={{flex: 1, marginLeft: 18}}>
              {sorted.map(([c, v]) => (
                <View key={c} style={{flexDirection: 'row', alignItems: 'center', marginBottom: 8}}>
                  <View style={{width: 10, height: 10, borderRadius: 5, backgroundColor: catOf(c).color, marginRight: 8}} />
                  <Txt style={{flex: 1}}>{c}</Txt>
                  <Txt sub size={12}>{Math.round((v / total) * 100)}%</Txt>
                </View>
              ))}
            </View>
          </View>
        ) : <Empty icon="chart" title="No expenses yet" text="Add expenses this month to see your breakdown." />}
      </Card>
      <Card>
        <Txt bold size={16} style={{marginBottom: 6}}>Monthly report</Txt>
        <Row l="Income" v={money(income)} c={t.income} />
        <Row l="Expenses" v={money(total)} c={t.expense} />
        <Row l="Savings" v={`${money(income - total)}${income ? ` (${rate}%)` : ''}`} />
        <Row l="Avg. daily spend" v={money(total / (now.getDate() || 1))} />
        {sorted[0] && <Row l="Top category" v={`${sorted[0][0]} • ${money(sorted[0][1])}`} />}
      </Card>
      <Btn title="Export all transactions (CSV)" outline onPress={() => Share.share({title: 'Expense report', message: toCsv(txns)})} />
    </ScrollView>
  );
}