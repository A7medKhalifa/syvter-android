import {View, Text} from 'react-native';
import React from 'react';
import CustomSlider from 'react-native-custom-slider';
import {styles} from '../styles';

const Slider = ({
  handleSliderValueChange,
  currentTime,
  duration,
}: {
  handleSliderValueChange?: any;
  currentTime?: any;
  duration?: any;
}) => {
  const formatTime = (time: any) => {
    const minutes = Math.floor(time / 60);
    const seconds = Math.floor(time % 60);
    return `${minutes}:${seconds < 10 ? '0' : ''}${seconds}`;
  };

  return (
    <View style={styles.TimeSliderContainer}>
      <Text style={styles.TimeSlider}>
        {formatTime(parseInt(currentTime))} / {formatTime(parseInt(duration))}
      </Text>
      <CustomSlider
        maximumTrackTintColor="rgba(255, 255, 255, 0.48)"
        minimumTrackTintColor="white"
        value={currentTime / duration || 0}
        onValueChange={handleSliderValueChange}
        trackStyle={styles.trackStyle}
        customThumb={<View style={styles.customThumb} />}
      />
    </View>
  );
};

export default Slider;
