import React from 'react';
import {FlatList, View, Text, TouchableOpacity, Image, Animated, Easing} from 'react-native';
import {styles} from '../style';
import {DownArrow} from 'assets/svgs';
import {handleInfinityScroll} from 'theme/HF';

const AnimatedAcordion = ({data, query}: {data?: any; query?: any}) => (
  <View style={styles.containerStyle}>
    <FlatList
      data={data}
      onMomentumScrollEnd={event => {
        if (handleInfinityScroll(event)) {
          query;
        }
      }}
      renderItem={({item}) => (
        <AccordionItem
          title={item?.question}
          description={item?.answer}
          icon={item?.icon}
        />
      )}
    />
  </View>
);

const AccordionItem = ({title, description, icon}: any) => {
  const animatedValue = React.useRef(new Animated.Value(0)).current;
  const [bodySectionHeight, setBodySectionHeight] = React.useState(0);
  const [isOpen, setIsOpen] = React.useState(false);

  const bodyHeight = animatedValue.interpolate({
    inputRange: [0, 1],
    outputRange: [0, bodySectionHeight],
  });

  const iconRotation = animatedValue.interpolate({
    inputRange: [0, 1],
    outputRange: ['0deg', '180deg'],
  });

  const toggleButton = () => {
    if (isOpen) {
      Animated.timing(animatedValue, {
        toValue: 0,
        duration: 500,
        easing: Easing.bezier(0.4, 0.0, 0.2, 1),
        useNativeDriver: false,
      }).start();
    } else {
      Animated.timing(animatedValue, {
        toValue: 1,
        duration: 500,
        easing: Easing.bezier(0.4, 0.0, 0.2, 1),
        useNativeDriver: false,
      }).start();
    }
    setIsOpen(!isOpen);
  };

  return (
    <View style={styles.subContainer}>
      <TouchableOpacity
        activeOpacity={0.7}
        style={styles.btnStyle}
        onPress={toggleButton}>
        <Image style={styles.Image} source={{uri: icon}} />
        <Text style={styles.title}>{title}</Text>
        <Animated.View style={{transform: [{rotate: iconRotation}]}}>
          <DownArrow style={styles.svgStyle} />
        </Animated.View>
      </TouchableOpacity>

      <Animated.View style={[styles.descStyle, {height: bodyHeight}]}>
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