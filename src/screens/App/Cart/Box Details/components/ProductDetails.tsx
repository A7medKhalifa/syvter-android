import {View, Text, Image, TouchableOpacity, Dimensions} from 'react-native';
import React from 'react';
import ReactNativeModal from 'react-native-modal';
import {styles} from '../styles';
import {Close} from 'assets/svgs';
import RenderHtml from 'react-native-render-html';
import {useAppSelector} from 'store/store';
import {selectProductDetails} from 'store/app';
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
  const Data = useAppSelector(selectProductDetails);
  const source = {
    html: Data?.items[index]?.description,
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
              source={{uri: Data?.items[index]?.image}}
            />
          </View>
          <Text style={[styles.Title, {fontSize: 17}]}>
            {Data?.items[index]?.name}
          </Text>
          <RenderHtml
            baseStyle={styles.baseStyle}
            source={source}
            contentWidth={Dimensions.get('window').width}
          />
          <View style={[styles.priceContainer, {marginTop: 15}]}>
            {Data?.items[index]?.discount_price && (
              <Text style={styles.discountPrice}>
                {Data?.items[index]?.price} جنية
              </Text>
            )}
            {reward != null ? (
              <Text style={styles.price}>
                {Data?.items[index]?.discount_price
                  ? Data?.items[index]?.discount_price
                  : Data?.items[index]?.price}
                جنية
              </Text>
            ) : (
              <Text style={styles.price}>مجاني</Text>
            )}
          </View>
        </KeyboardAwareScrollView>
      </View>
    </ReactNativeModal>
  );
};

export default ProductDetails;
