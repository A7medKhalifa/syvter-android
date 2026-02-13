import {View, Text, Image, TouchableOpacity, FlatList} from 'react-native';
import React from 'react';
import {styles} from './styles';
import {Minus, Plus} from 'assets/svgs';
import GeneralSlice, {
  selectCustomBoxData,
  selectCustomBoxIds,
} from 'store/general';
import {useAppDispatch, useAppSelector} from 'store/store';

const BoxItem = ({
  onPress,
  item,
  reward,
  options,
  index,
}: {
  onPress?: () => void;
  item?: any;
  reward?: boolean;
  options?: boolean;
  index?: any;
}) => {
  const dispatch = useAppDispatch();
  const BoxData = useAppSelector(selectCustomBoxData);
  const BoxIds = useAppSelector(selectCustomBoxIds);
  const Variation = item?.variants?.find(
    (watch: any) => watch.id === BoxIds[index]?.id,
  );

  const UpdateQuantity = (quantity?: number) => {
    let arr = JSON.parse(JSON.stringify(BoxIds));
    arr[index]['quantity'] = quantity;
    dispatch(GeneralSlice.changeCustomBoxIDs(arr));
  };

  return (
    <View>
      <TouchableOpacity
        onPress={onPress}
        activeOpacity={1}
        style={styles.TopContainer}>
        <View style={styles.TextContainer}>
          <Text numberOfLines={2} style={styles.Title}>
            {item?.name}
          </Text>
          <View style={styles.PriceContainer2}>
            <FlatList
              horizontal
              data={item?.attributes}
              style={{flexGrow: 0}}
              renderItem={({item}) => (
                <View style={styles.RateContainer}>
                  <Text style={styles.Rate}>{item?.attribute} :</Text>
                  <Text style={styles.SubQuantity}>{item?.value}</Text>
                </View>
              )}
            />
            {!options && item?.quantity != null && (
              <View style={styles.RateContainer}>
                <Text style={styles.SubQuantity}>{item?.quantity}</Text>
                <Text style={styles.Rate}>العدد :</Text>
              </View>
            )}

            {options ? (
              <View style={[styles.RowBetween, {width: '100%', marginTop: 15}]}>
                <View style={styles.RowBetween}>
                  <Plus
                    height={30}
                    width={40}
                    onPress={() => UpdateQuantity(2)}
                  />
                  <View style={styles.NumContainer}>
                    <Text style={styles.Quantity}>
                      {BoxIds[index]?.quantity}
                    </Text>
                  </View>
                  <Minus
                    height={30}
                    width={40}
                    onPress={() => UpdateQuantity(1)}
                  />
                </View>
                <View style={styles.PriceContainer}>
                  {reward != null ? (
                    <Text style={styles.DiscoutPrice}>مجاني</Text>
                  ) : (
                    <>
                      {(Variation?.discount_price > 0 ||
                        (!Variation && item?.discount_price > 0)) && (
                        <Text style={styles.Price}>
                          {Variation?.price || item?.price}جنية
                        </Text>
                      )}
                      <Text style={styles.DiscoutPrice}>
                        {Variation?.discount_price > 0
                          ? Variation?.discount_price
                          : Variation?.price ||
                            (item?.discount_price > 0
                              ? item?.discount_price
                              : item?.price)}
                        جنية
                      </Text>
                    </>
                  )}
                </View>
              </View>
            ) : (
              <View style={styles.PriceContainer}>
                {reward != null ? (
                  <Text style={styles.DiscoutPrice}>مجاني</Text>
                ) : (
                  <Text style={styles.DiscoutPrice}>{item?.price} جنية</Text>
                )}
              </View>
            )}
          </View>
        </View>
        <View style={styles.ImageContainer}>
          <Image style={styles.Image} source={{uri: Variation?.image || item?.image}} />
        </View>
      </TouchableOpacity>
    </View>
  );
};

export default BoxItem;
