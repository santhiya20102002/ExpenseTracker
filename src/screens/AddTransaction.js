import React, {useState} from 'react';
import {View, SectionList, TextInput, Alert, ScrollView, TouchableOpacity} from 'react-native';
import {useApp} from '../context/AppContext';
import {Txt, Segmented, TxnRow, Empty, FAB} from '../ui';
import Icon from '../components/Icon';
import {money, dateLabel, sum} from '../utils/helpers';

export default function Transactions({navigation}) {
  const {txns, removeTxn, categories, t} = useApp();
  const [f, setF] = useState('all');      // type filter: all | income | expense
  const [cat, setCat] = useState('all');  // category filter: 'all' or a category name
  const [q, setQ] = useState('');

  // Category chips follow the type filter (e.g. "Salary" is hidden when viewing Expenses)
  const visibleCats = categories.filter(c => f === 'all' || c.kind === 'both' || c.kind === f);
  const activeCat = visibleCats.some(c => c.name === cat) ? cat : 'all';

  const list = txns.filter(x =>
    (f === 'all' || x.type === f) &&
    (activeCat === 'all' || x.category === activeCat) &&
    `${x.note} ${x.category}`.toLowerCase().includes(q.toLowerCase()));

  const sections = [];
  list.forEach(x => {
    const title = dateLabel(x.date);
    const last = sections[sections.length - 1];
    last && last.title === title ? last.data.push(x) : sections.push({title, data: [x]});
  });

  const income = sum(list, 'income');
  const expense = sum(list, 'expense');
  const filtered = f !== 'all' || activeCat !== 'all' || q.length > 0;

  const clearFilters = () => { setF('all'); setCat('all'); setQ(''); };
  const confirmDelete = x =>
    Alert.alert('Delete transaction?', `${x.note || x.category} • ${money(x.amount)}`, [
      {text: 'Cancel', style: 'cancel'}, {text: 'Delete', style: 'destructive', onPress: () => removeTxn(x.id)},
    ]);

  const CatChip = ({name, color, icon}) => {
    const on = activeCat === name;
    const c = color || t.primary;
    return (
      <TouchableOpacity activeOpacity={0.8} onPress={() => setCat(name)}
        style={{flexDirection: 'row', alignItems: 'center', paddingHorizontal: 14, paddingVertical: 9, borderRadius: 20, marginRight: 8,
          backgroundColor: on ? c : t.card, borderWidth: 1, borderColor: on ? c : t.border}}>
        {icon ? <View style={{marginRight: 6}}><Icon name={icon} size={15} color={on ? '#fff' : c} /></View> : null}
        <Txt bold size={13} style={{color: on ? '#fff' : t.text}}>{name === 'all' ? 'All categories' : name}</Txt>
      </TouchableOpacity>
    );
  };

  return (
    <View style={{flex: 1, backgroundColor: t.bg}}>
      <View style={{padding: 20, paddingBottom: 0}}>
        <View style={{flexDirection: 'row', alignItems: 'center', backgroundColor: t.card, borderRadius: 14, borderWidth: 1, borderColor: t.border, paddingHorizontal: 12, marginBottom: 14}}>
          <Icon name="search" size={18} color={t.sub} />
          <TextInput value={q} onChangeText={setQ} placeholder="Search transactions" placeholderTextColor={t.sub}
            style={{flex: 1, color: t.text, paddingVertical: 12, marginLeft: 8}} />
        </View>
        <Segmented value={f} onChange={setF} options={[{key: 'all', label: 'All'}, {key: 'income', label: 'Income', color: t.income}, {key: 'expense', label: 'Expense', color: t.expense}]} />
      </View>

      {/* Category filter */}
      <View style={{marginBottom: 10}}>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{paddingHorizontal: 20}}>
          <CatChip name="all" />
          {visibleCats.map(c => <CatChip key={c.name} name={c.name} color={c.color} icon={c.icon} />)}
        </ScrollView>
      </View>

      {/* Result summary */}
      <View style={{flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 20, marginBottom: 6}}>
        <Txt sub size={13}>{list.length} transaction{list.length === 1 ? '' : 's'}</Txt>
        <View style={{flexDirection: 'row', alignItems: 'center'}}>
          {income > 0 && <Txt bold size={13} style={{color: t.income, marginRight: 10}}>+{money(income)}</Txt>}
          {expense > 0 && <Txt bold size={13} style={{color: t.expense}}>-{money(expense)}</Txt>}
          {filtered && (
            <TouchableOpacity onPress={clearFilters} style={{marginLeft: 12}}>
              <Txt bold size={13} style={{color: t.primary}}>Clear</Txt>
            </TouchableOpacity>
          )}
        </View>
      </View>

      <SectionList sections={sections} keyExtractor={x => String(x.id)} stickySectionHeadersEnabled={false}
        contentContainerStyle={{paddingHorizontal: 20, paddingBottom: 110}}
        ListEmptyComponent={<Empty title="Nothing found" text="Try another category or filter, or add a new transaction." />}
        renderSectionHeader={({section}) => <Txt sub bold size={13} style={{marginTop: 6, marginBottom: 8}}>{section.title.toUpperCase()}</Txt>}
        renderItem={({item}) => <TxnRow x={item} onPress={() => navigation.navigate('AddTransaction', {txn: item})} onLongPress={() => confirmDelete(item)} />} />
      <FAB onPress={() => navigation.navigate('AddTransaction')} />
    </View>
  );
}