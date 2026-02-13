import React from 'react';
import { FlatList, View, Text, TouchableOpacity, Image, } from 'react-native';
import Animated, { interpolate, useAnimatedStyle, useSharedValue, withTiming, Easing, } from 'react-native-reanimated';
import { styles } from '../style';
import { DownArrow } from 'assets/svgs';



const AnimatedAcordion = ({ data }: { data?: any }) => (
  <View style={styles.containerStyle}>
    <FlatList
      scrollEnabled={false}
      data={data}
      renderItem={({ item }) => (
        <AccordionItem title={item?.question} description={item?.answer} />
      )}
    />
  </View>
);

const AccordionItem = ({ title, description }: any) => {
  const shareValue = useSharedValue(0);
  const [bodySectionHeight, setBodySectionHeight] = React.useState(0);

  const bodyHeight = useAnimatedStyle(() => ({
    height: interpolate(shareValue.value, [0, 1], [0, bodySectionHeight])
  }));

  const iconStyle = useAnimatedStyle(() => {
    return {
      transform: [
        {
          rotate: `${interpolate(shareValue.value, [0, 1], [0, 180])}deg`,
        },
      ],
    };
  });

  const toggleButton = () => {
    if (shareValue.value === 0) {
      shareValue.value = withTiming(1, {
        duration: 500,
        easing: Easing.bezier(0.4, 0.0, 0.2, 1),
      });
    } else {
      shareValue.value = withTiming(0, {
        duration: 500,
        easing: Easing.bezier(0.4, 0.0, 0.2, 1),
      });
    }
  };

  return (
    <View style={styles.subContainer}>
      <TouchableOpacity
        activeOpacity={0.7}
        style={styles.btnStyle}
        onPress={toggleButton}>
        <Text style={styles.title}>{title}</Text>
        <Animated.View style={iconStyle}>
          <DownArrow style={styles.svgStyle} />
        </Animated.View>
      </TouchableOpacity>

      <Animated.View
        style={[styles.descStyle, bodyHeight]}>
        <View
          style={styles.bodyContainer}
          onLayout={event => {
            setBodySectionHeight(event.nativeEvent.layout.height);
          }}>
          <View style={styles.divider} />
          <Text style={styles.descriptionText}>{description}</Text>
        </View>
      </Animated.View>

    </View>
  );
};


export default AnimatedAcordion;