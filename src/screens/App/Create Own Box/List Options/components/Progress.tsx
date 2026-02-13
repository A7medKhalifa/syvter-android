import React, {useState, useEffect} from 'react';
import {View, Text} from 'react-native';
import {styles} from '../styles';

const ProgressBar = ({
  targetNumber,
  duration,
  stopPercentages,
  pauseDurations,
  type,
}: any) => {
  const [progress, setProgress] = useState(0);
  const [step, setStep] = useState(0);
  const intervalTime = 100;

  const stopValues = stopPercentages.map(
    (percent: any) => targetNumber * (percent / 100),
  );

  useEffect(() => {
    let interval: any;

    const startInterval = (increment: any, finalValue: any, nextStep: any) => {
      interval = setInterval(() => {
        setProgress(prevProgress => {
          const newProgress = prevProgress + increment;
          if (newProgress >= finalValue) {
            clearInterval(interval);
            if (nextStep < stopValues.length) {
              setTimeout(() => {
                setStep(nextStep);
              }, pauseDurations[nextStep - 1]);
            }
            return finalValue;
          }
          return newProgress;
        });
      }, intervalTime);
    };

    if (step < stopValues.length) {
      const increment =
        (stopValues[step] - (step > 0 ? stopValues[step - 1] : 0)) /
        ((duration * 1000) / intervalTime);
      startInterval(increment, stopValues[step], step + 1);
    }

    return () => clearInterval(interval); // Cleanup interval on unmount
  }, [step, stopValues, duration, pauseDurations]);

  return (
    <View style={styles.ProgressContainer}>
      <Text style={styles.ProgressTitle}>
        جاري رفع {type == 'image' ? 'الصورة' : 'الفيديو'} {Math.floor(progress)}%
      </Text>
      <View style={styles.progressBar}>
        <View
          style={[
            styles.progress,
            {width: `${(progress / targetNumber) * 100}%`},
          ]}
        />
      </View>
    </View>
  );
};

export default ProgressBar;
