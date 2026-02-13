import React from 'react';
import {styles} from './styles';
import {SafeAreaView} from 'react-native-safe-area-context';
import TitleBackHeader from 'components/TitleBackHeader';
import {ScrollView, View} from 'react-native';
import {AddBigAddress} from 'assets/svgs';
import Form from './components/Form';
import {useRoute} from '@react-navigation/core';
import {useAppSelector} from 'store/store';
import {selectToFriendData} from 'store/general';
import {KeyboardAwareScrollView} from 'react-native-keyboard-aware-scroll-view';

const AddFriendAddressScreen = () => {
  const route = useRoute().params;
  const data = useAppSelector(selectToFriendData);
  return (
    <SafeAreaView edges={['top']} style={styles.Container}>
      <KeyboardAwareScrollView
        enableOnAndroid={true}
        extraScrollHeight={0}
        contentContainerStyle={{flexGrow: 1}}
        style={{flex: 1}}
        showsVerticalScrollIndicator={false}>
        <TitleBackHeader Title="بيانات مستلم الهديه" />
        <View style={{height: 30}} />
        <Form data={data} route={route} />
        <View style={{height: 40}} />
      </KeyboardAwareScrollView>
    </SafeAreaView>
  );
};

export default AddFriendAddressScreen;
