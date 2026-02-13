import { TouchableOpacity} from 'react-native';
import React from 'react';
import { styles } from '../styles';
import Video from 'react-native-fast-video';
import Slider from './Slider';

const VideoPlayer = React.forwardRef(
  ({muted, uri, isPlaying, onPlay}: any, ref) => {
    const [currentTime, setCurrentTime] = React.useState(0);
    const [duration, setDuration] = React.useState(0);
    const videoRef: any = React.useRef(null);
    React.useEffect(() => {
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

export default VideoPlayer;
