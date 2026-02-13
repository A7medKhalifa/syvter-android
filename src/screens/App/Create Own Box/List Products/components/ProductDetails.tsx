import {View, Text, Image, TouchableOpacity} from 'react-native';
import React from 'react';
import ReactNativeModal from 'react-native-modal';
import {styles} from '../styles';
import {Close} from 'assets/svgs';
import RenderHtml from 'react-native-render-html';
import {useAppSelector} from 'store/store';
import {selectAllItems} from 'store/app';
import {KeyboardAwareScrollView} from 'react-native-keyboard-aware-scroll-view';

const ProductDetails = ({
  isVisible,
  setIsVisible,
  index,
  reward,
}: {
  reward?: boolean;
  isVisible?: boolean;
  setIsVisible?: any;
  index?: any;
}) => {
  const Data = useAppSelector(selectAllItems);

  const source = {
    html: Data[index]?.description,
  };
  return (
    <ReactNativeModal
      animationIn={'fadeInUp'}
      isVisible={isVisible}
      onBackButtonPress={() => setIsVisible(false)}
      onBackdropPress={() => setIsVisible(false)}
      style={styles.ItemModalContainer}>
      <View style={styles.Modal}>
        <TouchableOpacity
          activeOpacity={0.8}
          onPress={() => setIsVisible(false)}
          style={styles.CloseButton}>
          <Close stroke="#fff" height={30} width={30} />
        </TouchableOpacity>
        <KeyboardAwareScrollView
          showsVerticalScrollIndicator={false}
          scrollEnabled>
          <View style={styles.ModalImageContainer}>
            <Image
              style={styles.ModalImage}
              source={{uri: Data[index]?.image}}
            />
          </View>
          <Text style={[styles.Title2, {fontSize: 17}]}>
            {Data[index]?.name}
          </Text>
          <RenderHtml baseStyle={styles.baseStyle} source={source} />
          <View style={[styles.priceContainer, {marginTop: 15}]}>
            {Data[index]?.discount_price && (
              <Text style={styles.discountPrice}>
                {Data[index]?.price} جنية
              </Text>
            )}
            <Text style={styles.price}>
              {Data[index]?.discount_price
                ? Data[index]?.discount_price
                : Data[index]?.price}{' '}
              جنية
            </Text>
          </View>
        </KeyboardAwareScrollView>
      </View>
    </ReactNativeModal>
  );
};

export default ProductDetails;
