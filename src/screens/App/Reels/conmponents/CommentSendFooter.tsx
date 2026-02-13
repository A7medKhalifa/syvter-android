import {View, Text, TouchableOpacity, TextInput, FlatList} from 'react-native';
import React from 'react';
import {AddImage, Close, SendComment} from 'assets/svgs';
import {pickImageFromGallary} from 'theme/HF';
import LottieView from 'lottie-react-native';
import {styles} from '../styles';
import {ButtonLoading} from 'assets/lottie';
import ReelsThunks from 'store/Reels/thunks';
import {useAppDispatch} from 'store/store';
import FastImage from 'react-native-fast-image';
import ReelsSlice from 'store/Reels';

const CommentSendFooter = ({
  text,
  setText,
  setImage,
  ReelData,
  Images,
  id,
  index,
  item
}: {
  text?: string;
  setText?: any;
  setImage?: any;
  ReelData?: any;
  Images?: any;
  id?: any;
  index?: any;
  item?: any;
}) => {
  const dispatch = useAppDispatch();
  const [load, setLoad] = React.useState<any>(false);
  const _AddComment = () => {
    setLoad(true);
    const formData = new FormData();
    formData.append('description', text);
    for (let i = 0; i < ReelData?.images?.length; i++) {
      formData.append(`media[${i}]`, {
        uri: Images[i]?.sourceURL,
        type: Images[i]?.mime,
        name: Images[i]?.filename,
      });
    }
    dispatch(ReelsThunks.doAddComment({id: id, data: formData})).then(() => {
      dispatch(ReelsThunks.doGetComments(id)).then(() => {
        dispatch(
          ReelsSlice.changeReelCommentsCount({
            index: index,
            likes_count: item?.comments_count + 1,
          }),
        );
        dispatch(ReelsThunks.doGetReelsNumbers(id));
        setText('');
        setImage([]);
        setLoad(false);
      });
    });
  };
  return (
    <>
      <View style={styles.ImagesContainer2}>
        <FlatList
          horizontal={true}
          data={Images}
          style={{direction: 'rtl'}}
          ItemSeparatorComponent={() => <View style={{width: 12}} />}
          renderItem={({item, index}) => (
            <FastImage
              source={{uri: item?.sourceURL}}
              style={styles.RatingImage}>
              <TouchableOpacity
                activeOpacity={0.8}
                onPress={() => {
                  let arr = [...Images];
                  arr?.splice(index, 1);
                  setImage(arr);
                }}
                style={styles.CloseButton}>
                <Close stroke="#fff" height={20} width={20} />
              </TouchableOpacity>
            </FastImage>
          )}
        />
      </View>
      <View style={styles.BottomCommentsContainer}>
        <View style={styles.InputContainer}>
          <TextInput
            numberOfLines={1}
            value={text}
            onChangeText={(val: any) => setText(val)}
            placeholderTextColor={'#9E9E9E'}
            placeholder="أضافة تعليق على البوكس..."
            style={styles.Input}
            multiline
          />
          <AddImage
            width={'10%'}
            onPress={() => {
              pickImageFromGallary(setImage, true, 6);
            }}
          />
        </View>
        <TouchableOpacity
          disabled={load || text === '' || text === null}
          onPress={() => _AddComment()}
          activeOpacity={0.8}
          style={styles.SendButton}>
          {load ? (
            <LottieView
              autoPlay
              style={styles.ButtonLoading}
              source={ButtonLoading}
            />
          ) : (
            <SendComment />
          )}
        </TouchableOpacity>
      </View>
    </>
  );
};

export default CommentSendFooter;
