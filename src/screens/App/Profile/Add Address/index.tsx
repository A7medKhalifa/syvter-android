import React from 'react';
import {styles} from './styles';
import {SafeAreaView} from 'react-native-safe-area-context';
import TitleBackHeader from 'components/TitleBackHeader';
import {ScrollView, View} from 'react-native';
import {AddBigAddress} from 'assets/svgs';
import Form from './components/Form';
import {useRoute} from '@react-navigation/core';
import {KeyboardAwareScrollView} from 'react-native-keyboard-aware-scroll-view';

const AddAddressScreen = () => {
  const {data}: any = useRoute().params;
  return (
    <SafeAreaView edges={['top']} style={styles.Container}>
      <KeyboardAwareScrollView
        enableOnAndroid={true}
        extraScrollHeight={0}
        contentContainerStyle={{flexGrow: 1}}
        style={{flex: 1}}
        showsVerticalScrollIndicator={false}>
        <TitleBackHeader Title="عناويني" />
        <View style={styles.ItemsContainer}>
          <AddBigAddress />
        </View>
        <View style={{height: 30}} />
        <Form data={data} />
        <View style={{height: 40}} />
      </KeyboardAwareScrollView>
    </SafeAreaView>
  );
};

export default AddAddressScreen;
