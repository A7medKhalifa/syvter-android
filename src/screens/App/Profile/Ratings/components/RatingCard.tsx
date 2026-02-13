import {View, Text, TouchableOpacity} from 'react-native';
import React from 'react';
import {styles} from '../style';
import FastImage from 'react-native-fast-image';
import {Dots} from 'assets/svgs';
import {AirbnbRating} from 'react-native-ratings';
import {Colors} from 'theme/colors';
import {DateFormatter} from 'theme/HF';
import ViewImage from 'components/ViewImage';
import {
  Menu,
  MenuOptions,
  MenuOption,
  MenuTrigger,
} from 'react-native-popup-menu';
import DeleteModal from './DeleteModal';
import {useNavigation} from '@react-navigation/native';

const RatingCard = ({item}: any) => {
  const {navigate} = useNavigation<any>();
  const [isVisible, setIsVisible] = React.useState(false);
  const [visable, setVisable] = React.useState(false);

  const [ind, setInd] = React.useState<any>(null);
  React.useEffect(() => {
    ind != null && setIsVisible(true);
  }, [ind]);

  return (
    <View style={styles.RatingCardContainer}>
      <DeleteModal
        isVisible={visable}
        setIsVisable={setVisable}
        id={item?.id}
      />
      <ViewImage
        setIsVisible={setIsVisible}
        isVisible={isVisible}
        link={item?.images[ind]}
      />
      <View style={styles.Row}>
        <View style={styles.TitlesContainer}>
          <Menu>
            <MenuTrigger>
              <Dots />
            </MenuTrigger>
            <MenuOptions optionsContainerStyle={{width: 100}}>
              <MenuOption
                onSelect={() => {
                  navigate('EditRating', {data: item});
                }}>
                <Text style={styles.Edit}>تعديل</Text>
              </MenuOption>
              <MenuOption
                onSelect={() => {
                  setVisable(true);
                }}>
                <Text style={styles.Delete}>حذف</Text>
              </MenuOption>
            </MenuOptions>
          </Menu>
          <View
            style={{width: '90%', height: 55, justifyContent: 'space-between'}}>
            <Text numberOfLines={2} style={styles.Title}>
              {item?.product?.name}{' '}
            </Text>
            <Text style={styles.Price}>{item?.product?.price} جنية</Text>
          </View>
        </View>
        <View style={styles.AvatarContainer}>
          <FastImage
            source={{uri: item?.product?.items[0]?.image}}
            resizeMode="contain"
            style={styles.Avatar}
          />
        </View>
      </View>
      <View style={styles.RowBetween}>
        <Text style={styles.Date}>
          {DateFormatter('2024-05-27T17:45:01.000000Z')}
        </Text>
        <AirbnbRating
          defaultRating={5 - 1}
          size={15}
          count={5}
          showRating={false}
          isDisabled={true}
          selectedColor={Colors.border2}
          unSelectedColor={'#f1c40f'}
          starContainerStyle={{width: 85, justifyContent: 'space-around'}}
        />
      </View>
      <View style={styles.divider2} />
      <Text style={styles.description}>{item?.comment}</Text>
      {item?.images && (
        <View style={styles.ImagesContainer}>
          {item?.images?.map((item: any, index: any) => (
            <>
              <TouchableOpacity
                activeOpacity={0.8}
                onPress={() => {
                  setInd(index);
                }}>
                <FastImage style={styles.RateImage} source={{uri: item}} />
              </TouchableOpacity>
            </>
          ))}
        </View>
      )}
    </View>
  );
};

export default RatingCard;
