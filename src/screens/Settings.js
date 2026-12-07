import React from 'react';
import {View, Switch, TouchableOpacity, Alert} from 'react-native';
import {useApp} from '../context/AppContext';
import {Card, Txt} from '../ui';
import Icon from '../components/Icon';

export default function Settings({navigation}) {
  const {dark, toggleDark, lock, t, txns, bioEnabled, bioAvailable, toggleBio} = useApp();
  const onBio = async on => {
    const ok = await toggleBio(on);
    if (!ok) Alert.alert('Not enabled', 'Biometric check was cancelled or failed.');
  };
  const Item = ({icon, title, sub, right, onPress}) => (
    <TouchableOpacity activeOpacity={onPress ? 0.7 : 1} onPress={onPress} style={{flexDirection: 'row', alignItems: 'center', paddingVertical: 10}}>
      <View style={{width: 40, height: 40, borderRadius: 14, backgroundColor: t.soft, alignItems: 'center', justifyContent: 'center', marginRight: 12}}>
        <Icon name={icon} size={20} color={t.primary} />
      </View>
      <View style={{flex: 1}}><Txt bold size={15}>{title}</Txt>{sub ? <Txt sub size={12}>{sub}</Txt> : null}</View>
      {right}
    </TouchableOpacity>
  );
  return (
    <View style={{flex: 1, backgroundColor: t.bg, padding: 20}}>
      <Card style={{alignItems: 'center', paddingVertical: 24}}>
        <View style={{width: 64, height: 64, borderRadius: 22, backgroundColor: t.primary, alignItems: 'center', justifyContent: 'center', marginBottom: 12}}>
          <Icon name="salary" size={30} color="#fff" />
        </View>
        <Txt bold size={18}>Smart Expense Tracker</Txt>
        <Txt sub>{txns.length} transactions • stored on this device</Txt>
      </Card>
      <Card>
        <Item icon="moon" title="Dark mode" sub="Easier on the eyes at night" right={<Switch value={dark} onValueChange={toggleDark} trackColor={{true: t.primary}} />} />
        <Item icon="fingerprint" title="Biometric unlock" sub={bioAvailable ? 'Fingerprint or face, PIN as backup' : 'Not available — add a fingerprint in phone settings'}
          right={<Switch value={bioEnabled} disabled={!bioAvailable} onValueChange={onBio} trackColor={{true: t.primary}} />} />
        <Item icon="list" title="Categories" sub="Add, edit or remove your own categories" onPress={() => navigation.navigate('Categories')} />
        <Item icon="lock" title="Lock app" sub="Require your PIN to reopen" onPress={lock} />
        <Item icon="info" title="About" sub="Version 1.1.0 • Works 100% offline" />
      </Card>
    </View>
  );
}