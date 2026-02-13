import React, {useCallback, useRef, useState} from 'react';
import {StyleSheet, Text, TouchableOpacity, View} from 'react-native';
import Video, {OnLoadData, OnProgressData} from 'react-native-fast-video';
import {RangeSliderTrimmerRef, VideoType} from 'src/@types';
import {FRAME_STATUS, width} from 'src/utils/Constants';
import FFmpegWrapper from 'src/lib/FFmpeg';
import WrapperContainer from 'components/Trimmer/WrapperContainer';
import RangeSliderTrimmer from 'components/Trimmer/RangeSliderTrimmer';
import Button from 'components/Button';
import {useNavigation, useRoute} from '@react-navigation/native';
import {styles} from './styles';
import {Pause} from 'assets/svgs';

const SLIDER_WIDTH = width / 1.1;

const Trimmer = () => {
  const {media, setMedia, setUploaded}: any = useRoute().params;
  const navigation = useNavigation<any>();
  const [selectedVideo, setSelectedVideo] = useState<any>(media);
  const videoPlayerRef = useRef<any>(null);
  const childRef = useRef<RangeSliderTrimmerRef>();
  const [startTime, setStartTime] = useState(0);
  const [endTime, setEndTime] = useState(0);
  const [frames, setFrames] = useState<any>([]);
  const [progress, setProgress] = useState(0);
  const [paused, setPaused] = useState(false);
  const [originalPath, setOriginalPath] = useState('');
  const [totalDuration, setTotalDuration] = useState<number>();

  const onValueChange = useCallback((val: number) => {
    if (videoPlayerRef.current) {
      setPaused(true);
      setStartTime(val);
      videoPlayerRef.current.seek(val);
    }else{
      setPaused(false);
    }
  }, []);

  const onValueChange2 = useCallback(
    (val: number) => {
      if (videoPlayerRef.current) {
        setPaused(false);
        videoPlayerRef?.current?.seek(startTime);
        setEndTime(val);
      }
    },
    [startTime],
  );

  const [currentTimeRef, setCurrentTimeRef] = useState(0);

  const handleOnProgress = ({currentTime}: OnProgressData) => {
    setCurrentTimeRef(Number(currentTime.toFixed(0)));
    if (childRef.current) {
      childRef.current.onRun({currentTime, startTime, endTime});
    }
    if (currentTime >= endTime) {
      if (videoPlayerRef.current) {
        setPaused(true);
      }
    } else {
      setPaused(false);
    }
  };

  const handleVideoLoad = (videoAssetLoaded: OnLoadData) => {
    const numberOfFrames = Math.ceil(videoAssetLoaded.duration);
    setEndTime(Number(videoAssetLoaded.duration.toFixed(0)));
    setTotalDuration(Number(videoAssetLoaded.duration.toFixed(0)));
    let tempFrames = Array(numberOfFrames).fill({
      status: FRAME_STATUS.LOADING.name.description,
    });
    setFrames(tempFrames);
    if (selectedVideo) {
      FFmpegWrapper.getFrames(
        selectedVideo.localFileName,
        selectedVideo?.path,
        numberOfFrames,
        (filePath: string) => {
          const _framesURI = [];
          for (let i = 0; i < numberOfFrames; i++) {
            _framesURI.push(
              `${filePath.replace('%4d', String(i + 1).padStart(4, '0'))}`,
            );
          }
          const _frames = _framesURI.map(_frameURI => ({
            uri: _frameURI,
            status: FRAME_STATUS.READY.name.description,
          }));
          setFrames(_frames);
        },
        () => {},
        () => {},
      );
    }
  };

  const cutVideoSegment = () => {
    if (selectedVideo) {
      FFmpegWrapper.cutSegment(
        selectedVideo.localFileName,
        selectedVideo?.path,
        startTime.toFixed(2),
        endTime.toFixed(2),
        (filePath: string) => {
          setOriginalPath(`file://${filePath}`);
          setMedia({
            uri: `file://${filePath}`,
            type: 'video/mp4',
            name: filePath,
          });
          setUploaded(true);
          navigation.goBack();
          console.log('original path++++', `file://${filePath}`);
        },
        (error: unknown) => {
          console.error('Failed to cut segment:', error);
        },
        (time: number) => {
          const progressPercentage = Math.min(
            (time / (selectedVideo.duration * 1000)) * 100,
            100,
          );
          setProgress(progressPercentage);
        },
      );
    }
  };

  const formatTime = (time: any) => {
    const minutes = Math.floor(time / 60);
    const seconds = Math.floor(time % 60);
    return `${minutes}:${seconds < 10 ? '0' : ''}${seconds}`;
  };

  return (
    <WrapperContainer>
      <>
        {selectedVideo ? (
          <View style={{height: '75%', paddingHorizontal: 15}}>
            <Video
              ref={videoPlayerRef}
              style={styles.video}
              paused={paused}
              source={{uri: selectedVideo?.path}}
              onLoad={handleVideoLoad}
              onProgress={handleOnProgress}
            />
          </View>
        ) : null}

        <View>
          <View style={styles.bottomView}>
            <Text style={styles.timeText}>
              {formatTime(currentTimeRef)} / {formatTime(endTime)}
            </Text>
            <View />
          </View>
          {frames.length > 0 && selectedVideo && totalDuration ? (
            <RangeSliderTrimmer
              key={frames}
              ref={childRef}
              //@ts-ignore : will fix later
              min={0}
              max={totalDuration}
              step={1}
              onValueChange={onValueChange}
              onValueChange2={onValueChange2}
              frames={frames}
              sliderWidth={SLIDER_WIDTH}
            />
          ) : null}
        </View>
      </>
      <View style={styles.ButtonsContainer}>
        <Button
          NotFill
          Title="الغاء"
          onPress={() => {
            navigation.goBack();
            setMedia(null);
          }}
          style={{width: '48%'}}
        />
        <Button
          Title="قص الفيديو"
          onPress={cutVideoSegment}
          style={{width: '48%'}}
        />
      </View>
    </WrapperContainer>
  );
};

export default Trimmer;
