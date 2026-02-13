import {View, Text, TouchableOpacity} from 'react-native';
import React from 'react';
import {styles} from '../styles';
import {
  ReelComment,
  ReelShare,
  ReelUnlike,
  ReelLike,
  UnMute,
  Mute,
} from 'assets/svgs';
import {useAppDispatch} from 'store/store';
import ReelsThunks from 'store/Reels/thunks';
import {_ShareReelFunction} from 'theme/shareReel';
import ReelsSlice from 'store/Reels';

const Reaction = ({
  index,
  item,
  setCommentVisable,
  ReelsNumbers,
  setMuted,
  muted,
  numLoad,
}: {
  index: any;
  item: any;
  setCommentVisable: any;
  ReelsNumbers?: any;
  setMuted?: any;
  muted?: any;
  numLoad?: any;
}) => {
  const dispatch = useAppDispatch();

  return (
    <View style={styles.ReactionContainer}>
      <TouchableOpacity
        activeOpacity={0.8}
        onPress={() => {
          setMuted(!muted);
        }}
        style={styles.subContainer}>
        {muted ? (
          <>
            <Mute width="35" height="32" />
            {/* <View style={styles.ReactionCounterContainer}>
              <Text style={styles.ReactionCounter}>0%</Text>
            </View> */}
          </>
        ) : (
          <>
            <UnMute width="35" height="32" />
            {/* <View style={styles.ReactionCounterContainer}>
              <Text style={styles.ReactionCounter}>100%</Text>
            </View> */}
          </>
        )}
      </TouchableOpacity>

      <TouchableOpacity
        activeOpacity={0.8}
        style={styles.subContainer}
        onPress={() => {
          item?.liked == 0
            ? dispatch(ReelsThunks.doLikeReel(item?.id)).then(() => {
                dispatch(ReelsThunks.doGetReelsNumbers(item?.id));
                dispatch(ReelsSlice.changeReelLiked({index: index, liked: 1}));
                dispatch(
                  ReelsSlice.changeReelLikesCount({
                    index: index,
                    likes_count: item?.likes_count + 1,
                  }),
                );
              })
            : dispatch(ReelsThunks.doUnLikeReel(item?.id)).then(() => {
                dispatch(ReelsThunks.doGetReelsNumbers(item?.id));
                dispatch(ReelsSlice.changeReelLiked({index: index, liked: 0}));
                dispatch(
                  ReelsSlice.changeReelLikesCount({
                    index: index,
                    likes_count: item?.likes_count - 1,
                  }),
                );
              });
        }}>
        {item?.liked == 0 ? (
          <ReelUnlike width="35" height="35" />
        ) : (
          <ReelLike width="35" height="35" />
        )}
        <View style={styles.ReactionCounterContainer}>
          <Text
            style={
              item?.liked == 0
                ? styles.ReactionCounter
                : styles.ReactionCounter2
            }>
            {item?.likes_count}
          </Text>
        </View>
      </TouchableOpacity>
      <TouchableOpacity
        activeOpacity={0.8}
        onPress={() => setCommentVisable(true)}
        style={styles.subContainer}>
        <ReelComment width="33" height="33" />
        <View style={styles.ReactionCounterContainer}>
          <Text style={styles.ReactionCounter}>{item?.comments_count}</Text>
        </View>
      </TouchableOpacity>
      <TouchableOpacity
        activeOpacity={0.8}
        onPress={() => _ShareReelFunction(item?.id, dispatch, index, item)}
        style={styles.subContainer}>
        <ReelShare width="33" height="33" />
        <View style={styles.ReactionCounterContainer}>
          <Text style={styles.ReactionCounter}>{item?.shares_count}</Text>
        </View>
      </TouchableOpacity>
    </View>
  );
};

export default Reaction;
