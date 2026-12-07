import React from 'react';
import {View, Text, TouchableOpacity, StyleSheet} from 'react-native';
import Svg, {Circle, G} from 'react-native-svg';
import {useApp} from './context/AppContext';
import Icon from './components/Icon';
import {catOf} from './theme';
import {money} from './utils/helpers';

export const Card = ({children, style}) => {
  const {t} = useApp();
  return <View style={[s.card, {backgroundColor: t.card, borderColor: t.border}, style]}>{children}</View>;
};
export const Txt = ({children, style, sub, bold, size = 14}) => {
  const {t} = useApp();
  return <Text style={[{color: sub ? t.sub : t.text, fontSize: size, fontWeight: bold ? '700' : '400'}, style]}>{children}</Text>;
};
export const Btn = ({title, onPress, color, outline, style}) => {
  const {t} = useApp();
  const c = color || t.primary;
  return (
    <TouchableOpacity activeOpacity={0.85} onPress={onPress}
      style={[s.btn, outline ? {borderWidth: 1.5, borderColor: c} : {backgroundColor: c}, style]}>
      <Text style={{color: outline ? c : '#fff', fontWeight: '700', fontSize: 15}}>{title}</Text>
    </TouchableOpacity>
  );
};
export const Segmented = ({options, value, onChange}) => {
  const {t} = useApp();
  return (
    <View style={[s.seg, {backgroundColor: t.card, borderColor: t.border}]}>
      {options.map(o => (
        <TouchableOpacity key={o.key} onPress={() => onChange(o.key)}
          style={[s.segItem, value === o.key && {backgroundColor: o.color || t.primary}]}>
          <Text style={{fontWeight: '600', color: value === o.key ? '#fff' : t.sub}}>{o.label}</Text>
        </TouchableOpacity>
      ))}
    </View>
  );
};
export const CatIcon = ({cat, size = 44, selected}) => {
  const c = catOf(cat);
  return (
    <View style={{width: size, height: size, borderRadius: size / 2.4, alignItems: 'center', justifyContent: 'center',
      backgroundColor: selected ? c.color : c.color + '22'}}>
      <Icon name={c.icon} size={size * 0.5} color={selected ? '#fff' : c.color} />
    </View>
  );
};
export const TxnRow = ({x, onPress, onLongPress}) => {
  const {t} = useApp();
  const inc = x.type === 'income';
  return (
    <TouchableOpacity activeOpacity={0.7} onPress={onPress} onLongPress={onLongPress}
      style={[s.row, {backgroundColor: t.card, borderColor: t.border}]}>
      <CatIcon cat={x.category} />
      <View style={{flex: 1, marginLeft: 12}}>
        <Txt bold size={15}>{x.note || x.category}</Txt>
        <Txt sub size={12}>{x.category}</Txt>
      </View>
      <Txt bold size={15} style={{color: inc ? t.income : t.text}}>{inc ? '+' : '-'}{money(x.amount)}</Txt>
    </TouchableOpacity>
  );
};
export const Progress = ({pct, height = 8}) => {
  const {t} = useApp();
  const c = pct >= 100 ? t.expense : pct >= 80 ? t.warn : t.income;
  return (
    <View style={{height, backgroundColor: t.border, borderRadius: height, marginTop: 8, overflow: 'hidden'}}>
      <View style={{height, borderRadius: height, width: `${Math.min(pct, 100)}%`, backgroundColor: c}} />
    </View>
  );
};
export const Empty = ({icon = 'receipt', title, text}) => {
  const {t} = useApp();
  return (
    <View style={{alignItems: 'center', padding: 36}}>
      <View style={{width: 72, height: 72, borderRadius: 36, backgroundColor: t.soft, alignItems: 'center', justifyContent: 'center', marginBottom: 14}}>
        <Icon name={icon} size={30} color={t.primary} />
      </View>
      <Txt bold size={16}>{title}</Txt>
      <Txt sub style={{textAlign: 'center', marginTop: 4}}>{text}</Txt>
    </View>
  );
};
export const FAB = ({onPress}) => {
  const {t} = useApp();
  return (
    <TouchableOpacity activeOpacity={0.85} onPress={onPress}
      style={[s.fab, {backgroundColor: t.primary}]}>
      <Icon name="plus" size={28} color="#fff" sw={2.5} />
    </TouchableOpacity>
  );
};
export const BarChart = ({data}) => {
  const {t} = useApp();
  const max = Math.max(...data.map(d => d.value), 0);
  return (
    <View style={{flexDirection: 'row', alignItems: 'flex-end', height: 160}}>
      {data.map(d => {
        const top = max > 0 && d.value === max;
        return (
          <View key={d.label} style={{alignItems: 'center', flex: 1, justifyContent: 'flex-end'}}>
            <Text style={{color: t.primary, fontSize: 10, fontWeight: '700', height: 14}}>{top ? Math.round(d.value) : ''}</Text>
            <View style={{width: 22, height: Math.max((d.value / (max || 1)) * 105, 4), borderRadius: 8,
              backgroundColor: top ? t.primary : t.primary + '44'}} />
            <Text style={{color: t.sub, fontSize: 11, marginTop: 6}}>{d.label}</Text>
          </View>
        );
      })}
    </View>
  );
};
export const Donut = ({data, total, size = 140, label}) => {
  const {t} = useApp();
  const sw = 16, r = size / 2 - sw, c = 2 * Math.PI * r;
  let acc = 0;
  return (
    <View style={{width: size, height: size, alignItems: 'center', justifyContent: 'center'}}>
      <Svg width={size} height={size}>
        <G rotation="-90" origin={`${size / 2}, ${size / 2}`}>
          <Circle cx={size / 2} cy={size / 2} r={r} stroke={t.border} strokeWidth={sw} fill="none" />
          {data.map(d => {
            const len = (d.value / total) * c;
            const el = <Circle key={d.label} cx={size / 2} cy={size / 2} r={r} stroke={d.color} strokeWidth={sw}
              fill="none" strokeDasharray={`${Math.max(len - 2, 0)} ${c - len + 2}`} strokeDashoffset={-acc} />;
            acc += len;
            return el;
          })}
        </G>
      </Svg>
      <View style={{position: 'absolute', alignItems: 'center'}}>
        <Txt sub size={11}>{label}</Txt>
        <Txt bold size={15}>{money(total)}</Txt>
      </View>
    </View>
  );
};
export const s = StyleSheet.create({
  card: {borderRadius: 18, padding: 16, marginBottom: 14, borderWidth: 1},
  btn: {paddingVertical: 15, borderRadius: 14, alignItems: 'center'},
  seg: {flexDirection: 'row', borderRadius: 14, padding: 4, borderWidth: 1, marginBottom: 16},
  segItem: {flex: 1, paddingVertical: 10, borderRadius: 10, alignItems: 'center'},
  row: {flexDirection: 'row', alignItems: 'center', padding: 12, borderRadius: 16, borderWidth: 1, marginBottom: 10},
  fab: {position: 'absolute', right: 20, bottom: 20, width: 58, height: 58, borderRadius: 29, alignItems: 'center',
    justifyContent: 'center', elevation: 6, shadowColor: '#000', shadowOpacity: 0.25, shadowRadius: 8, shadowOffset: {width: 0, height: 4}},
});
