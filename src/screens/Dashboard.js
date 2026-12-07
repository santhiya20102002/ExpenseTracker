import React from 'react';
import {ScrollView, View, TouchableOpacity} from 'react-native';
import {useSafeAreaInsets} from 'react-native-safe-area-context';
import {useApp} from '../context/AppContext';
import {Card, Txt, TxnRow, Progress, Empty, FAB} from '../ui';
import Icon from '../components/Icon';
import {money, sum, inMonth, monthName} from '../utils/helpers';

export default function Dashboard({navigation}) {
  const {txns, budgets, t, lock} = useApp();
  const insets = useSafeAreaInsets();
  const m = inMonth(txns);
  const inc = sum(m, 'income'), exp = sum(m, 'expense');
  const h = new Date().getHours();
  const greet = h < 12 ? 'Good morning' : h < 17 ? 'Good afternoon' : 'Good evening';
  const limit = budgets.TOTAL, pct = limit ? (exp / limit) * 100 : 0;
  const Pill = ({icon, label, value, color}) => (
    <View style={{flex: 1, flexDirection: 'row', alignItems: 'center', backgroundColor: 'rgba(255,255,255,0.14)', borderRadius: 14, padding: 10}}>
      <View style={{width: 32, height: 32, borderRadius: 16, backgroundColor: color, alignItems: 'center', justifyContent: 'center', marginRight: 8}}>
        <Icon name={icon} size={16} color="#fff" sw={2.5} />
      </View>
      <View><Txt size={11} style={{color: '#C7D2FE'}}>{label}</Txt><Txt bold style={{color: '#fff'}}>{money(value)}</Txt></View>
    </View>
  );
  return (
    <View style={{flex: 1, backgroundColor: t.bg}}>
      <ScrollView contentContainerStyle={{padding: 20, paddingTop: insets.top + 16, paddingBottom: 110}}>
        <View style={{flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20}}>
          <View><Txt sub>{greet} 👋</Txt><Txt bold size={24}>My Wallet</Txt></View>
          <TouchableOpacity onPress={lock} style={{width: 42, height: 42, borderRadius: 21, backgroundColor: t.card, borderWidth: 1, borderColor: t.border, alignItems: 'center', justifyContent: 'center'}}>
            <Icon name="lock" size={18} color={t.text} />
          </TouchableOpacity>
        </View>

        <View style={{backgroundColor: t.hero, borderRadius: 26, padding: 22, overflow: 'hidden', marginBottom: 18}}>
          <View style={{position: 'absolute', right: -40, top: -40, width: 160, height: 160, borderRadius: 80, backgroundColor: 'rgba(255,255,255,0.08)'}} />
          <View style={{position: 'absolute', right: 40, bottom: -60, width: 140, height: 140, borderRadius: 70, backgroundColor: 'rgba(255,255,255,0.06)'}} />
          <Txt size={13} style={{color: '#C7D2FE'}}>Total balance • {monthName()}</Txt>
          <Txt bold style={{color: '#fff', fontSize: 36, marginVertical: 8}}>{money(inc - exp)}</Txt>
          <View style={{flexDirection: 'row', gap: 10, marginTop: 8}}>
            <Pill icon="down" label="Income" value={inc} color={t.income} />
            <View style={{width: 10}} />
            <Pill icon="up" label="Expenses" value={exp} color={t.expense} />
          </View>
        </View>

        {limit > 0 && (
          <Card>
            <View style={{flexDirection: 'row', justifyContent: 'space-between'}}>
              <Txt bold>Monthly budget</Txt><Txt sub>{Math.round(pct)}% used</Txt>
            </View>
            <Progress pct={pct} />
            <Txt sub size={12} style={{marginTop: 8}}>
              {pct >= 100 ? `Over budget by ${money(exp - limit)}` : `${money(limit - exp)} left of ${money(limit)}`}
            </Txt>
          </Card>
        )}

        <View style={{flexDirection: 'row', justifyContent: 'space-between', marginBottom: 12}}>
          <Txt bold size={18}>Recent transactions</Txt>
          <TouchableOpacity onPress={() => navigation.navigate('Transactions')}><Txt style={{color: t.primary, fontWeight: '600'}}>See all</Txt></TouchableOpacity>
        </View>
        {txns.slice(0, 5).map(x => (
          <TxnRow key={x.id} x={x} onPress={() => navigation.navigate('AddTransaction', {txn: x})} />
        ))}
        {!txns.length && <Empty title="No transactions yet" text="Tap the + button to add your first income or expense." />}
      </ScrollView>
      <FAB onPress={() => navigation.navigate('AddTransaction')} />
    </View>
  );
}
