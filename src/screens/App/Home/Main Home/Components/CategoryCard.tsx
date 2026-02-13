import {View, Text, Image, TouchableOpacity} from 'react-native';
import React from 'react';
import {styles} from '../styles';
import {useNavigation} from '@react-navigation/native';
import FastImage from 'react-native-fast-image';

const CategoryCard = ({item, style}: {item?: any; style?: any}) => {
  const navigation = useNavigation<any>();
  return (
    <TouchableOpacity
      activeOpacity={0.8}
      onPress={() => navigation.navigate('CategoriesData', {id: item?.id})}
      style={[styles.CategoryCardContainer,]}>
      <FastImage
        source={{uri: item?.image}}
        style={styles.CategoryCardImage}
      />
      <View style={styles.CategoryCardTextOverlay}>
        <Text style={styles.CategoryCardTitle}>{item?.name}</Text>
      </View>
    </TouchableOpacity>
  );
};

export default CategoryCard;
