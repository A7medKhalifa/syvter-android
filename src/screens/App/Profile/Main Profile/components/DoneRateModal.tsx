import {View, Text, Image} from 'react-native';
import React from 'react';
import RnModal from 'react-native-modal';
import {LogOutImg} from 'assets/images';
import {styles} from '../styles';
import Button from 'components/Button';
import {useAppDispatch, useAppSelector} from 'store/store';
import GeneralSlice, {selectDoneRate} from 'store/general';
import LottieView from 'lottie-react-native';
import {Lottie1} from 'assets/lottie';
import {ThanksRate} from 'assets/svgs';

const DoneRateModal = () => {
  const dispatch = useAppDispatch();
  const DoneRate = useAppSelector(selectDoneRate);
  return (
    <RnModal isVisible={DoneRate}>
      <View style={styles.SuccessContainer}>
        <LottieView autoPlay source={Lottie1} style={styles.SuccessImage} />
        <ThanksRate width={'80%'} style={{marginVertical: 20}} />
        <View style={[styles.RowBettween, {width: '100%'}]}>
          <Button
            Title="استلام الهدية"
            onPress={() => {
              dispatch(GeneralSlice.changeDoneRate());
            }}
            style={{height: 50}}
          />
        </View>
      </View>
    </RnModal>
  );
};

export default DoneRateModal;
