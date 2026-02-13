import {View, Text, Image, TouchableOpacity, FlatList} from 'react-native';
import React from 'react';
import {styles} from '../styles';
import {useAppSelector} from 'store/store';
import {selectCustomBoxIds} from 'store/general';

const BoxItems = ({index, item}: {index?: any; item?: any}) => {
  const BoxIds = useAppSelector(selectCustomBoxIds);
  const Variation = item?.variants?.find(
    (watch: any) => watch.id === BoxIds[index]?.id,
  );

  const displayData =
    item?.variants && item?.variants.length > 0 && Variation ? Variation : item;

  return (
    <TouchableOpacity activeOpacity={1} style={styles.BoxTypeContainer}>
      <View style={styles.BoxTypeTextContainer}>
        <Text numberOfLines={2} style={styles.BoxTypeTitle}>
          {displayData?.name || item?.name}
        </Text>
        <View style={styles.priceContainer}>
          <View style={styles.Row}>
            <Text style={styles.priceTitle}>{BoxIds[index]?.quantity}</Text>
            <Text style={styles.priceTitle}>العدد :</Text>
          </View>

          <View style={styles.priceContainer2}>
            {displayData?.discount_price > 0 && (
              <Text style={styles.Price}>
                {displayData?.price * BoxIds[index]?.quantity}جنية
              </Text>
            )}
            <Text style={styles.DiscoutPrice}>
              {displayData?.discount_price > 0
                ? displayData?.discount_price * BoxIds[index]?.quantity
                : displayData?.price * BoxIds[index]?.quantity}
              جنية
            </Text>
          </View>

          {/* <Text style={styles.price}>{displayData?.price}جنية</Text> */}
        </View>
      </View>
      <View style={styles.BoxTypeImageContainer}>
        <Image
          source={{uri: displayData?.image || item?.image}}
          style={styles.BoxTypeImage}
        />
      </View>
    </TouchableOpacity>
  );
};

export default BoxItems;
