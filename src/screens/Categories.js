import React, {useState, useRef} from 'react';
import {ScrollView, View, TextInput, TouchableOpacity, Alert} from 'react-native';
import {useSafeAreaInsets} from 'react-native-safe-area-context';
import {useApp} from '../context/AppContext';
import useKeyboard from '../utils/useKeyboard';
import {Card, Txt, Btn, Segmented, CatIcon} from '../ui';
import Icon from '../components/Icon';
import {CATEGORIES, ICONS, COLORS} from '../theme';

export default function Categories() {
  const {categories, addCategory, updateCategory, removeCategory, t} = useApp();
  const kb = useKeyboard();
  const insets = useSafeAreaInsets();
  const scrollRef = useRef(null);
  const [editing, setEditing] = useState(null); // original name of the category being edited, or null
  const [name, setName] = useState('');
  const [kind, setKind] = useState('expense');
  const [icon, setIcon] = useState('gift');
  const [color, setColor] = useState(COLORS[3]);
  const isDefault = n => CATEGORIES.some(c => c.name === n);

  const reset = () => { setEditing(null); setName(''); setKind('expense'); setIcon('gift'); setColor(COLORS[3]); };
  const startEdit = c => {
    setEditing(c.name); setName(c.name); setKind(c.kind); setIcon(c.icon); setColor(c.color);
    scrollRef.current?.scrollTo({y: 0, animated: true});
  };
  const save = async () => {
    const n = name.trim();
    if (!n) return Alert.alert('Name required', 'Enter a name for your category.');
    if (categories.some(c => c.name.toLowerCase() === n.toLowerCase() && c.name !== editing))
      return Alert.alert('Already exists', 'A category with this name already exists.');
    if (editing) await updateCategory(editing, {name: n, icon, color, kind});
    else await addCategory({name: n, icon, color, kind});
    reset();
  };
  const confirmDelete = c =>
    Alert.alert(`Delete "${c.name}"?`, 'Its transactions will be moved to "Other".', [
      {text: 'Cancel', style: 'cancel'},
      {text: 'Delete', style: 'destructive', onPress: () => { if (editing === c.name) reset(); removeCategory(c.name); }},
    ]);

  return (
    <ScrollView ref={scrollRef} style={{backgroundColor: t.bg}} keyboardShouldPersistTaps="handled"
      contentContainerStyle={{padding: 20, paddingBottom: 40 + kb + insets.bottom}}>
      <Card>
        <Txt bold size={16} style={{marginBottom: 12}}>{editing ? `Edit "${editing}"` : 'New category'}</Txt>
        <View style={{flexDirection: 'row', alignItems: 'center', marginBottom: 14}}>
          <View style={{width: 48, height: 48, borderRadius: 20, backgroundColor: color, alignItems: 'center', justifyContent: 'center', marginRight: 12}}>
            <Icon name={icon} size={24} color="#fff" />
          </View>
          <TextInput value={name} onChangeText={setName} maxLength={16} placeholder="e.g. Gym, Pets, Movies" placeholderTextColor={t.sub}
            style={{flex: 1, color: t.text, backgroundColor: t.bg, borderRadius: 12, padding: 12, borderWidth: 1, borderColor: t.border}} />
        </View>
        <Segmented value={kind} onChange={setKind}
          options={[{key: 'expense', label: 'Expense', color: t.expense}, {key: 'income', label: 'Income', color: t.income}, {key: 'both', label: 'Both'}]} />
        <Txt sub bold size={12} style={{marginBottom: 8}}>ICON</Txt>
        <View style={{flexDirection: 'row', flexWrap: 'wrap', marginBottom: 6}}>
          {ICONS.map(i => (
            <TouchableOpacity key={i} onPress={() => setIcon(i)}
              style={{width: 44, height: 44, borderRadius: 14, margin: 4, alignItems: 'center', justifyContent: 'center',
                backgroundColor: icon === i ? color : t.bg, borderWidth: 1, borderColor: icon === i ? color : t.border}}>
              <Icon name={i} size={20} color={icon === i ? '#fff' : t.sub} />
            </TouchableOpacity>
          ))}
        </View>
        <Txt sub bold size={12} style={{marginVertical: 8}}>COLOR</Txt>
        <View style={{flexDirection: 'row', flexWrap: 'wrap', marginBottom: 16}}>
          {COLORS.map(c => (
            <TouchableOpacity key={c} onPress={() => setColor(c)}
              style={{width: 34, height: 34, borderRadius: 17, margin: 5, backgroundColor: c,
                borderWidth: 3, borderColor: color === c ? t.text : 'transparent'}} />
          ))}
        </View>
        <Btn title={editing ? 'Save changes' : 'Add category'} onPress={save} />
        {editing && <Btn title="Cancel" outline style={{marginTop: 10}} onPress={reset} />}
      </Card>

      <Txt sub bold size={12} style={{marginBottom: 10}}>ALL CATEGORIES</Txt>
      {categories.map(c => (
        <Card key={c.name} style={{flexDirection: 'row', alignItems: 'center', padding: 12, marginBottom: 10,
          borderColor: editing === c.name ? t.primary : t.border}}>
          <CatIcon cat={c.name} />
          <View style={{flex: 1, marginLeft: 12}}>
            <Txt bold size={15}>{c.name}</Txt>
            <Txt sub size={12}>{c.kind === 'both' ? 'Income & Expense' : c.kind === 'income' ? 'Income' : 'Expense'}{isDefault(c.name) ? ' • Default' : ''}</Txt>
          </View>
          {!isDefault(c.name) && (
            <>
              <TouchableOpacity onPress={() => startEdit(c)} style={{padding: 8}}>
                <Icon name="edit" size={20} color={t.primary} />
              </TouchableOpacity>
              <TouchableOpacity onPress={() => confirmDelete(c)} style={{padding: 8}}>
                <Icon name="trash" size={20} color={t.expense} />
              </TouchableOpacity>
            </>
          )}
        </Card>
      ))}
    </ScrollView>
  );
}