import React, {useRef, useState, useEffect} from 'react';
import {View, FlatList, TouchableOpacity, Dimensions} from 'react-native';
import Video from 'react-native-fast-video';
import Slider from './conmponents/Slider';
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
import {Pause, CloseReels} from 'assets/svgs';
import Comments from './conmponents/Comments';
import {useNavigation, useRoute} from '@react-navigation/native';
import {handleInfinityScroll} from 'theme/HF';
import LottieView from 'lottie-react-native';
import {BigLoader} from 'assets/lottie';
import {ActivityIndicator} from 'react-native';
const {height} = Dimensions.get('window');
const VideoItem = React.forwardRef(
  ({muted, uri, isPlaying, onPlay}: any, ref) => {
    const [currentTime, setCurrentTime] = useState(0);
    const [duration, setDuration] = useState(0);
    const videoRef: any = useRef(null);
    useEffect(() => {
      if (!isPlaying) {
        setCurrentTime(0);
      }
    }, [isPlaying]);

    const onProgress = (data: any) => {
      setCurrentTime(data.currentTime);
    };

    const onLoad = (data: any) => {
      setDuration(data.duration);
    };

    const handleSliderValueChange = (value: any) => {
      videoRef.current.seek(value);
      setCurrentTime(value);
    };

    return (
      <TouchableOpacity
        activeOpacity={1}
        onPress={onPlay}
        style={styles.videoContainer}>
        <Video
          muted={muted}
          ref={videoRef}
          source={{uri}}
          style={styles.video}
          resizeMode="contain"
          paused={!isPlaying}
          onProgress={onProgress}
          onLoad={onLoad}
          repeat
          ignoreSilentSwitch="ignore"
        />

        <Slider
          currentTime={currentTime}
          duration={duration}
          handleSliderValueChange={handleSliderValueChange}
        />
      </TouchableOpacity>
    );
  },
);

const ReelsScreen = () => {
  const {product_id, reel_id, type}: any = useRoute().params;
  const flatListRef = useRef(null);

  const navigation = useNavigation<any>();
  const dispatch = useAppDispatch();
  const videoRefs = useRef(new Map());
  const [currentInd, setCurrentInd] = useState<any>(null);
  const [playingIndex, setPlayingIndex] = useState<any>(null);
  const [paused, setPaused] = useState(false);
  const [CommentVisable, setCommentVisable] = useState(false);
  const [muted, setMuted] = useState(false);
  const [limit, setLimit] = React.useState<number>(1);
  const [load, setLoad] = React.useState(false);
  const [load2, setLoad2] = React.useState(false);
  const [countLoad, setCountLoad] = React.useState(true);
  const Reels = useAppSelector(selectReels);
  const Page = useAppSelector(selectPage);
  const ReelsNumbers = useAppSelector(selectReelsNumbers);
  const viewConfigRef = useRef({viewAreaCoveragePercentThreshold: 50});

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
    setCountLoad(true);
    dispatch(ReelsSlice.chnageReelsNumbers());
    const viewableItem = viewableItems[0];
    if (viewableItem) {
      dispatch(
        ReelsThunks.doGetReelsNumbers(Reels[viewableItem.index]?.id),
      ).then(() => setCountLoad(false));
      setPlayingIndex(viewableItem.index);
      setPaused(false);
    } else {
      setPlayingIndex(null);
    }
  };

  const handlePlayPause = (index: any) => {
    setPlayingIndex((prevIndex: any) => (prevIndex === index ? null : index));
  };

  const renderItem = ({item, index}: any) => (
    <View style={[styles.videoContainer, {height: height}]}>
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
        ReelsNumbers={ReelsNumbers}
        setCommentVisable={setCommentVisable}
        item={item}
        setMuted={setMuted}
        muted={muted}
        load={countLoad}
      />
      <ProductData item={item} />
      <Comments
        CommentVisable={CommentVisable}
        setCommentVisable={setCommentVisable}
        id={Reels[currentInd]?.id}
      />
      <VideoItem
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
  );

  const viewabilityConfig = {
    waitForInteraction: true,
    itemVisiblePercentThreshold: 50,
  };
  
  return load ? (
    <View style={styles.LottieContainer}>
      <LottieView source={BigLoader} style={styles.Lottie} autoPlay />
    </View>
  ) : (
    <View style={styles.container}>
      <FlatList
        ref={flatListRef}
        pagingEnabled={true}
        renderItem={renderItem}
        keyExtractor={(item, index) => index.toString()}
        scrollEventThrottle={16}
        showsHorizontalScrollIndicator={false}
        showsVerticalScrollIndicator={false}
        initialNumToRender={1}
        removeClippedSubviews={true}
        onViewableItemsChanged={onViewableItemsChanged}
        viewabilityConfig={viewabilityConfig}
        pinchGestureEnabled={true}
        snapToAlignment="start"
        decelerationRate={'normal'}
        getItemLayout={(data, index) => ({
          length: height,
          offset: height * index,
          index,
        })}
        data={Reels}
        horizontal={false}
        onMomentumScrollEnd={event => {
          if (handleInfinityScroll(event)) {
            if (Reels?.length % 20 == 0 && limit != Page) {
              setLimit(limit + 1);
            }
          }
        }}
      />
      {load2 && (
        <View style={{backgroundColor: 'black', paddingBottom: 15}}>
          <ActivityIndicator size="small" color={'orange'} />
        </View>
      )}
    </View>
  );
};

export default ReelsScreen;
