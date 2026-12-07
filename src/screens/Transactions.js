import React, {useState} from 'react';
import {View, SectionList, TextInput, Alert, Modal, ScrollView, TouchableOpacity, TouchableWithoutFeedback} from 'react-native';
import {useSafeAreaInsets} from 'react-native-safe-area-context';
import {useApp} from '../context/AppContext';
import {Txt, Segmented, TxnRow, Empty, FAB, CatIcon, Btn} from '../ui';
import Icon from '../components/Icon';
import {money, dateLabel, sum} from '../utils/helpers';

export default function Transactions({navigation}) {
  const {txns, removeTxn, categories, t} = useApp();
  const insets = useSafeAreaInsets();
  const [f, setF] = useState('all');      // type filter: all | income | expense
  const [cat, setCat] = useState('all');  // category filter: 'all' or a category name
  const [q, setQ] = useState('');
  const [open, setOpen] = useState(false); // filter panel

  // Categories offered follow the type filter (e.g. "Salary" is hidden when viewing Expenses)
  const visibleCats = categories.filter(c => f === 'all' || c.kind === 'both' || c.kind === f);
  const activeCat = visibleCats.some(c => c.name === cat) ? cat : 'all';
  const activeCount = (f !== 'all' ? 1 : 0) + (activeCat !== 'all' ? 1 : 0);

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

  const reset = () => { setF('all'); setCat('all'); };
  const confirmDelete = x =>
    Alert.alert('Delete transaction?', `${x.note || x.category} • ${money(x.amount)}`, [
      {text: 'Cancel', style: 'cancel'}, {text: 'Delete', style: 'destructive', onPress: () => removeTxn(x.id)},
    ]);

  const Pill = ({label, onClear}) => (
    <TouchableOpacity onPress={onClear} style={{flexDirection: 'row', alignItems: 'center', backgroundColor: t.soft, borderRadius: 16, paddingHorizontal: 12, paddingVertical: 6, marginRight: 8}}>
      <Txt bold size={12} style={{color: t.primary}}>{label}  ✕</Txt>
    </TouchableOpacity>
  );

  return (
    <View style={{flex: 1, backgroundColor: t.bg}}>
      {/* Search + Filter button */}
      <View style={{flexDirection: 'row', alignItems: 'center', padding: 20, paddingBottom: 12}}>
        <View style={{flex: 1, flexDirection: 'row', alignItems: 'center', backgroundColor: t.card, borderRadius: 14, borderWidth: 1, borderColor: t.border, paddingHorizontal: 12}}>
          <Icon name="search" size={18} color={t.sub} />
          <TextInput value={q} onChangeText={setQ} placeholder="Search transactions" placeholderTextColor={t.sub}
            style={{flex: 1, color: t.text, paddingVertical: 12, marginLeft: 8}} />
        </View>
        <TouchableOpacity activeOpacity={0.8} onPress={() => setOpen(true)}
          style={{marginLeft: 10, width: 48, height: 48, borderRadius: 14, alignItems: 'center', justifyContent: 'center',
            backgroundColor: activeCount ? t.primary : t.card, borderWidth: 1, borderColor: activeCount ? t.primary : t.border}}>
          <Icon name="filter" size={22} color={activeCount ? '#fff' : t.text} />
          {activeCount > 0 && (
            <View style={{position: 'absolute', top: -6, right: -6, minWidth: 20, height: 20, borderRadius: 10, backgroundColor: t.expense, alignItems: 'center', justifyContent: 'center'}}>
              <Txt bold size={11} style={{color: '#fff'}}>{activeCount}</Txt>
            </View>
          )}
        </TouchableOpacity>
      </View>

      {/* Active filters */}
      {activeCount > 0 && (
        <View style={{flexDirection: 'row', paddingHorizontal: 20, marginBottom: 10}}>
          {f !== 'all' && <Pill label={f === 'income' ? 'Income' : 'Expense'} onClear={() => setF('all')} />}
          {activeCat !== 'all' && <Pill label={activeCat} onClear={() => setCat('all')} />}
        </View>
      )}

      {/* Result summary */}
      <View style={{flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 20, marginBottom: 6}}>
        <Txt sub size={13}>{list.length} transaction{list.length === 1 ? '' : 's'}</Txt>
        <View style={{flexDirection: 'row'}}>
          {income > 0 && <Txt bold size={13} style={{color: t.income, marginRight: 10}}>+{money(income)}</Txt>}
          {expense > 0 && <Txt bold size={13} style={{color: t.expense}}>-{money(expense)}</Txt>}
        </View>
      </View>

      <SectionList sections={sections} keyExtractor={x => String(x.id)} stickySectionHeadersEnabled={false}
        contentContainerStyle={{paddingHorizontal: 20, paddingBottom: 110}}
        ListEmptyComponent={<Empty title="Nothing found" text="Try another category or filter, or add a new transaction." />}
        renderSectionHeader={({section}) => <Txt sub bold size={13} style={{marginTop: 6, marginBottom: 8}}>{section.title.toUpperCase()}</Txt>}
        renderItem={({item}) => <TxnRow x={item} onPress={() => navigation.navigate('AddTransaction', {txn: item})} onLongPress={() => confirmDelete(item)} />} />
      <FAB onPress={() => navigation.navigate('AddTransaction')} />

      {/* Filter panel */}
      <Modal visible={open} transparent animationType="slide" onRequestClose={() => setOpen(false)}>
        <TouchableWithoutFeedback onPress={() => setOpen(false)}>
          <View style={{flex: 1, backgroundColor: 'rgba(0,0,0,0.45)', justifyContent: 'flex-end'}}>
            <TouchableWithoutFeedback>
              <View style={{backgroundColor: t.bg, borderTopLeftRadius: 26, borderTopRightRadius: 26, padding: 20, paddingBottom: 20 + insets.bottom}}>
                <View style={{flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16}}>
                  <Txt bold size={20}>Filters</Txt>
                  <TouchableOpacity onPress={reset}><Txt bold style={{color: t.primary}}>Reset</Txt></TouchableOpacity>
                </View>

                <Txt sub bold size={12} style={{marginBottom: 8}}>TYPE</Txt>
                <Segmented value={f} onChange={setF} options={[{key: 'all', label: 'All'}, {key: 'income', label: 'Income', color: t.income}, {key: 'expense', label: 'Expense', color: t.expense}]} />

                <Txt sub bold size={12} style={{marginBottom: 10}}>CATEGORY</Txt>
                <ScrollView style={{maxHeight: 280}} showsVerticalScrollIndicator={false}>
                  <View style={{flexDirection: 'row', flexWrap: 'wrap'}}>
                    <TouchableOpacity onPress={() => setCat('all')} style={{width: '25%', alignItems: 'center', marginBottom: 14}}>
                      <View style={{width: 54, height: 54, borderRadius: 54 / 2.4, alignItems: 'center', justifyContent: 'center',
                        backgroundColor: activeCat === 'all' ? t.primary : t.soft}}>
                        <Icon name="list" size={26} color={activeCat === 'all' ? '#fff' : t.primary} />
                      </View>
                      <Txt size={12} bold={activeCat === 'all'} style={{marginTop: 6}}>All</Txt>
                    </TouchableOpacity>
                    {visibleCats.map(c => (
                      <TouchableOpacity key={c.name} onPress={() => setCat(c.name)} style={{width: '25%', alignItems: 'center', marginBottom: 14}}>
                        <CatIcon cat={c.name} size={54} selected={activeCat === c.name} />
                        <Txt size={12} bold={activeCat === c.name} style={{marginTop: 6}} numberOfLines={1}>{c.name}</Txt>
                      </TouchableOpacity>
                    ))}
                  </View>
                </ScrollView>

                <Btn title={`Show ${list.length} result${list.length === 1 ? '' : 's'}`} onPress={() => setOpen(false)} style={{marginTop: 8}} />
              </View>
            </TouchableWithoutFeedback>
          </View>
        </TouchableWithoutFeedback>
      </Modal>
    </View>
  );
}