import React, {useRef, useState, useEffect} from 'react';
import {
  View,
  FlatList,
  TouchableOpacity,
  KeyboardAvoidingView,
  Platform,
  Text,
} from 'react-native';
import Reaction from './conmponents/Reaction';
import ProductData from './conmponents/Product';
import {useAppDispatch, useAppSelector} from 'store/store';
import ReelsSlice, {
  selectPage,
  selectReels,
  selectReelsNumbers,
} from 'store/Reels';
import ReelsThunks from 'store/Reels/thunks';
import {styles} from './styles';
import {Pause, CloseReels, ReelsPlaceholder} from 'assets/svgs';
import Comments from './conmponents/Comments';
import {useNavigation, useRoute} from '@react-navigation/native';
import {handleInfinityScroll} from 'theme/HF';
import LottieView from 'lottie-react-native';
import {BigLoader} from 'assets/lottie';
import {ActivityIndicator} from 'react-native';
import VideoPlayer from './conmponents/VideoPlayer';
import {SafeAreaView} from 'react-native-safe-area-context';
import AppThunks from 'store/app/thunks';

const ReelsScreen = () => {
  const {product_id, reel_id, type}: any = useRoute().params;

  const navigation = useNavigation<any>();
  const dispatch = useAppDispatch();
  const videoRefs = useRef(new Map());
  const [currentInd, setCurrentInd] = useState<any>(null);
  const [playingIndex, setPlayingIndex] = useState(null);
  const [paused, setPaused] = useState(false);
  const [CommentVisable, setCommentVisable] = useState(false);
  const [muted, setMuted] = useState(false);
  const [limit, setLimit] = React.useState<number>(1);
  const [load, setLoad] = React.useState(false);
  const [load2, setLoad2] = React.useState(false);
  const [numLoad, setNumLoad] = React.useState(true);
  const Reels = useAppSelector(selectReels);
  const Page = useAppSelector(selectPage);
  const ReelsNumbers = useAppSelector(selectReelsNumbers);

  React.useEffect(() => {
    const RenderFunction = navigation.addListener('focus', () => {
      setLimit(1);
      setLoad(true);
      dispatch(ReelsSlice.chnagePage(1));
      dispatch(ReelsSlice.changeReels([]));
      dispatch(
        ReelsThunks.doGetReels(
          product_id == undefined || product_id == null
            ? reel_id != undefined || reel_id != null
              ? `page=${limit}&reel_id=${reel_id}`
              : `page=${limit}`
            : `page=${limit}&product_id=${product_id}`,
        ),
      ).then(() => setLoad(false));
    });
    return RenderFunction;
  }, [navigation]);

  React.useEffect(() => {
    {
      limit > 1 && setLoad2(true);
    }
    {
      limit > 1 &&
        dispatch(
          ReelsThunks.doGetReels(
            product_id == undefined || product_id == null
              ? reel_id != undefined || reel_id != null
                ? `page=${limit}&reel_id=${reel_id}`
                : `page=${limit}`
              : `page=${limit}&product_id=${product_id}`,
          ),
        );
    }
  }, [limit]);

  React.useEffect(() => {
    dispatch(AppThunks.doGetCart());
    dispatch(
      ReelsThunks.doGetReels(
        product_id == undefined || product_id == null
          ? reel_id != undefined || reel_id != null
            ? `page=${1}&reel_id=${reel_id}`
            : `page=${1}`
          : `page=${1}&product_id=${product_id}`,
      ),
    );
  }, []);
  const onViewableItemsChanged = ({viewableItems}: any) => {
    dispatch(ReelsSlice.chnageReelsNumbers());
    const viewableItem = viewableItems[0];
    if (viewableItem) {
      setNumLoad(true);
      dispatch(
        ReelsThunks.doGetReelsNumbers(Reels[viewableItem.index]?.id),
      ).then(() => setNumLoad(false));
      setPlayingIndex(viewableItem.index);
      setPaused(false);
    } else {
      setPlayingIndex(null);
    }
  };

  const viewabilityConfig = {
    itemVisiblePercentThreshold: 50,
  };

  const handlePlayPause = (index: any) => {
    setPlayingIndex(prevIndex => (prevIndex === index ? null : index));
  };

  const renderItem = ({item, index}: any) => (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'position' : 'height'}
      style={{flex: 1, paddingBottom: Platform.OS == 'ios' ? 0 : 20}}>
      <View style={styles.videoContainer}>
        <TouchableOpacity
          activeOpacity={0.8}
          onPress={() => {
            setMuted(true);
            type == 'Home'
              ? navigation.navigate('Home')
              : type == 'App'
              ? navigation.navigate('App')
              : navigation.goBack();
          }}
          style={styles.closeReels}>
          <CloseReels />
        </TouchableOpacity>

        <Reaction
          index={index}
          ReelsNumbers={ReelsNumbers}
          setCommentVisable={setCommentVisable}
          item={item}
          setMuted={setMuted}
          muted={muted}
          numLoad={numLoad}
        />
        <ProductData item={item} setPaused={setPaused} />
        <Comments
          item={item}
          index={index}
          CommentVisable={CommentVisable}
          setCommentVisable={setCommentVisable}
          id={Reels[currentInd]?.id}
        />
        <VideoPlayer
          muted={muted}
          ref={ref => videoRefs.current.set(index, ref)}
          uri={item?.media}
          isPlaying={index === playingIndex}
          onPlay={() => {
            handlePlayPause(index);
            setPaused(!paused);
          }}
        />
        {paused && (
          <Pause
            onPress={() => {
              handlePlayPause(index);
              setPaused(!paused);
            }}
            style={styles.Pause}
          />
        )}
      </View>
    </KeyboardAvoidingView>
  );

  return load ? (
    <View style={styles.LottieContainer}>
      <LottieView source={BigLoader} style={styles.Lottie} autoPlay />
    </View>
  ) : (
    <>
      {Reels?.length == 0 ? (
        <SafeAreaView edges={['top']} style={styles.empty}>
          <TouchableOpacity
            activeOpacity={0.8}
            onPress={() => {
              setMuted(true);
              type == 'Home'
                ? navigation.navigate('Home')
                : type == 'App'
                ? navigation.navigate('App')
                : navigation.goBack();
            }}
            style={[styles.closeReels, {top: 70}]}>
            <CloseReels />
          </TouchableOpacity>
          <ReelsPlaceholder />
          <Text style={styles.emptyTitle}>مافيش محتوي!</Text>
          <Text style={styles.emptyText}>
            هنا هيكون فيديوهات ومراجعات لكل المنتجات والبوكسات الموجوده عندنا.
          </Text>
        </SafeAreaView>
      ) : (
        <FlatList
          data={Reels}
          showsVerticalScrollIndicator={false}
          renderItem={renderItem}
          keyExtractor={item => item.id}
          pagingEnabled
          onViewableItemsChanged={onViewableItemsChanged}
          viewabilityConfig={viewabilityConfig}
          onMomentumScrollEnd={event => {
            if (handleInfinityScroll(event)) {
              if (Reels?.length % 20 == 0 && limit != Page) {
                setLimit(limit + 1);
              }
            }
          }}
        />
      )}
      {load2 && (
        <View style={{backgroundColor: 'black', paddingBottom: 15}}>
          <ActivityIndicator size="small" color={'orange'} />
        </View>
      )}
    </>
  );
};

export default ReelsScreen;
