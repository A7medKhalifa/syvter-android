import {View, Text, TouchableOpacity} from 'react-native';
import React from 'react';
import {styles} from '../styles';
import {DateFormatter} from 'theme/HF';
import FastImage from 'react-native-fast-image';
import {useAppDispatch} from 'store/store';
import ReelsThunks from 'store/Reels/thunks';
import {Dislike, Like} from 'assets/svgs';
import {Logo} from 'assets/images';

const CommentDesign = ({item, id}: {item?: any; id?: any}) => {
  const dispatch = useAppDispatch();
    
  return (
    <>
      <View style={styles.RowBetween}>
        <Text style={styles.Date}>{DateFormatter(item?.created_at)}</Text>
        <View style={styles.Row}>
          <View style={styles.NameContainer}>
            <Text style={styles.Name}>{item?.user?.name}</Text>
          </View>
          <FastImage style={styles.Avatar} source={{uri: item?.user?.image}} />
        </View>
      </View>
      <View style={styles.divider} />
      <Text style={styles.description}>{item?.comment}</Text>
      {item?.media && (
        <View style={styles.ImagesContainer}>
          {item?.media?.map((item: any, index: any) => (
            <>
              <FastImage
                resizeMode="contain"
                style={styles.RateImage}
                source={{uri: item}}
              />
            </>
          ))}
        </View>
      )}

      <View style={styles.RowBetween2}>
        <TouchableOpacity
          activeOpacity={0.8}
          onPress={() =>
            item?.liked === false
              ? dispatch(ReelsThunks.doLikeComment(item?.id)).then(() =>
                  dispatch(ReelsThunks.doGetComments(id)),
                )
              : dispatch(ReelsThunks.doRemoveLikeCommentt(item?.id)).then(
                  () => {
                    dispatch(ReelsThunks.doGetComments(id));
                  },
                )
          }
          style={styles.Row2}>
          <Text
            style={
              item?.liked === true ? styles.ActiveLike : styles.deActiveLike
            }>
            مفيد
          </Text>
          <Like style={{marginTop:-4}} fill={item?.liked === true ? '#12D18E' : '#D9D9D9'} />
          <Text style={styles.deActiveDisLike}>{item?.likes_count}</Text>
        </TouchableOpacity>

        <TouchableOpacity
          activeOpacity={0.8}
          onPress={() =>
            item?.disliked === false
              ? dispatch(ReelsThunks.doUnLikeComment(item?.id)).then(() =>
                  dispatch(ReelsThunks.doGetComments(id)),
                )
              : dispatch(ReelsThunks.doRemoveLikeCommentt(item?.id)).then(
                  () => {
                    dispatch(ReelsThunks.doGetComments(id));
                  },
                )
          }
          style={styles.Row2}>
          <Text
            style={
              item?.disliked === true
                ? styles.ActiveDisLike
                : styles.deActiveDisLike
            }>
            غير مفيد
          </Text>
          <Dislike style={{marginTop:2}} fill={item?.disliked === true ? '#F75555' : '#D9D9D9'} />
          <Text style={styles.deActiveDisLike}>{item?.dislikes_count}</Text>
        </TouchableOpacity>
      </View>

      {item?.reply != null && (
        <View style={styles.ReplayContainer}>
          <Text style={styles.ReplayTitle}>ردا على التعليق</Text>
          <View style={[styles.Row, {justifyContent: 'flex-end', gap: 5}]}>
            <Text style={styles.ReplayName}>سيفتر البائع</Text>
            <View style={styles.LogoContainer}>
              <FastImage
                resizeMode="contain"
                style={styles.Logo}
                source={Logo}
              />
            </View>
          </View>
          <Text style={styles.ReplayText}>{item?.reply}</Text>
        </View>
      )}
    </>
  );
};

export default CommentDesign;
