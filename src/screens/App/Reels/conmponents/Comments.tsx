import {
  View,
  Text,
  FlatList,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import React from 'react';
import ReactNativeModal from 'react-native-modal';
import {CloseButton, Chat} from 'assets/svgs';
import {useAppDispatch, useAppSelector} from 'store/store';
import ReelsSlice, {
  selectReelCoumentsPage,
  selectReelDetails,
} from 'store/Reels';
import CommentDesign from './CommentDesign';
import CommentSendFooter from './CommentSendFooter';
import ReelsThunks from 'store/Reels/thunks';
import {styles} from '../styles';
import {handleInfinityScroll} from 'theme/HF';
import CustomToast from 'components/Toast';

const Comments = ({
  id,
  setCommentVisable,
  CommentVisable,
  index,
  item,
}: {
  id?: any;
  setCommentVisable?: any;
  CommentVisable?: any;
  index?: any;
  item?: any;
}) => {
  const dispatch = useAppDispatch();
  const Comments = useAppSelector(selectReelDetails);
  const Page = useAppSelector(selectReelCoumentsPage);
  const [text, setText] = React.useState('');
  const [Images, setImage] = React.useState<any>([]);
  const [limit, setLimit] = React.useState<number>(1);

  React.useEffect(() => {
    id != null &&
      CommentVisable == true &&
      dispatch(ReelsThunks.doGetComments(id));
  }, [CommentVisable]);

  React.useEffect(() => {
    CommentVisable == false && dispatch(ReelsSlice.chnageReelComments({}));
  }, [CommentVisable]);

  return (
    <ReactNativeModal
      backdropOpacity={0.9}
      isVisible={CommentVisable}
      animationIn={'slideInUp'}
      animationInTiming={900}
      animationOutTiming={800}
      animationOut={'slideOutDown'}
      swipeDirection="down" // You can specify multiple directions like ["up", "down", "left", "right"]
      onSwipeComplete={() => setCommentVisable(false)}
      onBackButtonPress={() => setCommentVisable(false)}
      onBackdropPress={() => setCommentVisable(false)}
      propagateSwipe={true}
      style={styles.CommentsContainer}>
      <View style={styles.CommentsView}>
        <CustomToast />
        <View style={styles.TopComments}>
          <View style={{width: 40}} />
          <View style={styles.CenterTopComments}>
            <View style={styles.SmallLine} />
            <Text style={styles.CommentsCount}>{Comments?.length} تعليق</Text>
          </View>
          <CloseButton onPress={() => setCommentVisable(false)} />
        </View>
        <FlatList
          data={Comments}
          showsVerticalScrollIndicator={false}
          style={{paddingTop: 15}}
          renderItem={({item}) => <CommentDesign item={item} id={id} />}
          ItemSeparatorComponent={() => <View style={{height: 30}} />}
          ListEmptyComponent={() => (
            <View style={styles.EmptyCommentsContainer}>
              <Chat />
              <Text style={styles.EmptyComments}>
                كن أول من يترك تعليقه على البوكس وشاركنا تجربتك!
              </Text>
            </View>
          )}
          onMomentumScrollEnd={event => {
            if (handleInfinityScroll(event)) {
              if (Comments?.length % 20 == 0 && limit != Page) {
                setLimit(limit + 1);
              }
            }
          }}
        />
        <KeyboardAvoidingView
          behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
          keyboardVerticalOffset={Platform.OS === 'ios' ? 250 : 0}
          style={{alignItems: 'center', width: '100%'}}>
          <View style={{alignItems: 'center', width: '100%'}}>
            <CommentSendFooter
              Images={Images}
              setImage={setImage}
              text={text}
              setText={setText}
              ReelData={Comments}
              id={id}
              index={index}
              item={item}
            />
          </View>
        </KeyboardAvoidingView>
      </View>
    </ReactNativeModal>
  );
};

export default Comments;
