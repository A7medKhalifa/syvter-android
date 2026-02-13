import {View, Text, Image} from 'react-native';
import React from 'react';
import RnModal from 'react-native-modal';
import {LogOutImg} from 'assets/images';
import {styles} from '../styles';
import Button from 'components/Button';
import {useAppDispatch, useAppSelector} from 'store/store';
import GeneralSlice, {selectDoneShare} from 'store/general';
import LottieView from 'lottie-react-native';
import {Lottie2} from 'assets/lottie';
import {ThanksShare} from 'assets/svgs';

const DoneShareApp = () => {
  const dispatch = useAppDispatch();
  const DoneShare = useAppSelector(selectDoneShare);
  return (
    <RnModal isVisible={DoneShare}>
      <View style={styles.SuccessContainer}>
        <LottieView autoPlay source={Lottie2} style={styles.SuccessImage} />
        <ThanksShare width={'80%'} style={{marginVertical: 20}} />
        <View style={[styles.RowBettween, {width: '100%'}]}>
          <Button
            Title="استلام الهدية"
            onPress={() => {
              dispatch(GeneralSlice.changeDoneShare());
            }}
            style={{height: 50}}
          />
        </View>
      </View>
    </RnModal>
  );
};

export default DoneShareApp;
