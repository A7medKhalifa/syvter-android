import React from 'react';
import {View, Text, Image, TouchableOpacity, Platform} from 'react-native';
import {styles} from '../styles';
import {
  AddToBoxButton,
  AddToBoxButton2,
  RemoveFromBoxButton,
} from 'assets/svgs';
import CustomDropDown from 'components/CustomDropDown';
import {useAppDispatch, useAppSelector} from 'store/store';
import GeneralSlice, {
  selectCustomBoxData,
  selectCustomBoxIds,
} from 'store/general';
import AppSlice from 'store/app';

const Card = ({item, onpress}: {item?: any; onpress?: any}) => {
  const dispatch = useAppDispatch();
  const BoxCart = useAppSelector(selectCustomBoxData);
  const CustomBoxIds = useAppSelector(selectCustomBoxIds);
  const [variation1, setVariation1] = React.useState<any>(null);
  const [variation2, setVariation2] = React.useState<any>(null);
  const [variation3, setVariation3] = React.useState<any>(null);
  const [Variation, setVariation] = React.useState<any>([]);
  const [selectedVariationId, setSelectedVariationId] =
    React.useState<any>(null);

  React.useEffect(() => {
    setVariation([]);
    setTimeout(() => {
      item?.variants?.length > 0 && setVariation([variation1?.id]);
      item?.variants?.length > 1 &&
        setVariation([variation1?.id, variation2?.id]);
      item?.variants?.length > 2 &&
        setVariation([variation1?.id, variation2?.id, variation3?.id]);
    }, 100);
  }, [variation1, variation2, variation3]);

  React.useEffect(() => {
    setSelectedVariationId(null);
    setTimeout(() => {
      setSelectedVariationId(
        item?.variants?.find(
          (variant: any) =>
            JSON.stringify(variant?.attribute_values_ids) ===
            JSON.stringify(Variation),
        )?.id,
      );
    }, 200);
  }, [Variation]);

  function getVariantById(id: any) {
    for (let variant of item?.variants) {
      if (variant.id === id) {
        return variant;
      }
    }
    return null;
  }
  const _AddToBox = () => {
    if (BoxCart?.findIndex((obj: any) => obj?.id === item?.id) != -1) {
      const arr = [...BoxCart];
      arr.splice(
        BoxCart?.findIndex((obj: any) => obj?.id === item?.id),
        1,
      );
      dispatch(GeneralSlice.changeCustomBoxData(arr));
    } else {
      if (item?.variants?.length > 0 && variation1 == null) {
        dispatch(
          AppSlice.changeAppMessage(`اختار ${item?.variants[0]?.name} المنتج`),
        );
        dispatch(AppSlice.changeAppHasError(true));
      } else if (item?.variants?.length > 1 && variation2 == null) {
        dispatch(
          AppSlice.changeAppMessage(`اختار ${item?.variants[1]?.name} المنتج`),
        );
        dispatch(AppSlice.changeAppHasError(true));
      } else if (item?.attributes?.length > 2 && variation3 == null) {
        dispatch(
          AppSlice.changeAppMessage(`اختار ${item?.variants[2]?.name} المنتج`),
        );
        dispatch(AppSlice.changeAppHasError(true));
      } else {
        const data = [...BoxCart];
        const IDS = [...CustomBoxIds];
        data?.push(item);
        if (item?.variants?.length > 0) {
          IDS?.push({
            id: item?.variants.find(
              (variant: any) =>
                JSON.stringify(variant.attribute_values_ids) ===
                JSON.stringify(Variation),
            )?.id,
            quantity: 1,
          });
        } else {
          IDS?.push({
            id: item?.id,
            quantity: 1,
          });
        }

        dispatch(GeneralSlice.changeCustomBoxData(data));
        dispatch(GeneralSlice.changeCustomBoxIDs(IDS));
      }
    }
  };

  return (
    <View>
      <TouchableOpacity
        onPress={onpress}
        activeOpacity={0.8}
        style={styles.TopContainer}>
        <View style={styles.TextContainer}>
          <Text numberOfLines={2} style={styles.Title}>
            {selectedVariationId != null
              ? getVariantById(selectedVariationId)?.name
              : item?.name}
          </Text>
          <View style={styles.PriceContainer2}>
            {(selectedVariationId != null
              ? getVariantById(selectedVariationId)?.discount_price?.toFixed(0)
              : item?.discount_price?.toFixed(0)) == null ? (
              <View style={styles.PriceContainer}>
                <Text style={styles.DiscoutPrice}>
                  {selectedVariationId != null
                    ? getVariantById(selectedVariationId)?.price?.toFixed(0)
                    : item?.price?.toFixed(0)}{' '}
                  جنية
                </Text>
              </View>
            ) : (
              <View style={styles.PriceContainer}>
                <Text style={styles.Price}>
                  {selectedVariationId != null
                    ? getVariantById(selectedVariationId)?.price?.toFixed(0)
                    : item?.price?.toFixed(0)}{' '}
                  جنية
                </Text>
                <Text style={styles.DiscoutPrice}>
                  {selectedVariationId != null
                    ? getVariantById(
                        selectedVariationId,
                      )?.discount_price?.toFixed(0)
                    : item?.discount_price?.toFixed(0)}{' '}
                  جنية
                </Text>
              </View>
            )}
          </View>
        </View>
        <View style={styles.ImageContainer}>
          <Image
            style={styles.Image}
            source={{
              uri:
                selectedVariationId != null
                  ? getVariantById(selectedVariationId)?.image
                  : item?.image,
            }}
          />
        </View>
      </TouchableOpacity>

      <View style={styles.BottomContainer}>
        {item?.variants?.length > 2 && (
          <CustomDropDown
            Label={item?.variants[2]?.name}
            data={item?.variants[2]?.attributes}
            setValue={setVariation3}
          />
        )}
        {item?.variants?.length > 1 && (
          <CustomDropDown
            Label={item?.variants[1]?.name}
            data={item?.variants[1]?.attributes}
            setValue={setVariation2}
          />
        )}
        {item?.variants?.length > 0 && (
          <CustomDropDown
            Label={item?.variants[0]?.name}
            data={item?.variants[0]?.attributes}
            setValue={setVariation1}
          />
        )}
      </View>
      {item?.attributes?.length > 2 ? (
        <AddToBoxButton2
          onPress={() => {
            _AddToBox();
          }}
          height={45}
        />
      ) : BoxCart?.findIndex((obj: any) => obj?.id === item?.id) != -1 ? (
        <RemoveFromBoxButton
          onPress={() => {
            _AddToBox();
          }}
          height={45}
        />
      ) : (
        <AddToBoxButton
          onPress={() => {
            _AddToBox();
          }}
          height={45}
        />
      )}
    </View>
  );
};

export default Card;
