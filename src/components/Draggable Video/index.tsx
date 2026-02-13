import {
  PanResponder,
  Animated,
  Dimensions,
  TouchableOpacity,
} from 'react-native';
import React from 'react';
import {styles} from './styles';
import Video from 'react-native-fast-video';
import {useNavigation} from '@react-navigation/native';

const DraggableVideo = ({data}:any) => {
  const navigation = useNavigation<any>();
  const {width, height} = Dimensions.get('window');
  const initialX = 0;
  const initialY = (height - 450) / 2;

  const pan: any = React.useRef(
    new Animated.ValueXY({x: initialX, y: initialY}),
  ).current;

  const panResponder = React.useRef(
    PanResponder.create({
      onStartShouldSetPanResponder: () => true,
      onPanResponderGrant: () => {
        pan.setOffset({
          x: pan.x._value,
          y: pan.y._value,
        });
        pan.setValue({x: 0, y: 0});
      },
      onPanResponderMove: (e, gestureState) => {
        let newX = gestureState.dx + pan.x._offset;
        let newY = gestureState.dy + pan.y._offset;

        // Boundary conditions
        if (newX < 0) newX = 0;
        if (newX > width - 120) newX = width - 120; // assuming the box width is 100
        if (newY < 0) newY = 0;
        if (newY > height - 170) newY = height - 170; // assuming the box height is 100

        pan.x.setValue(newX - pan.x._offset);
        pan.y.setValue(newY - pan.y._offset);
      },
      onPanResponderRelease: () => {
        pan.flattenOffset();
      },
    }),
  ).current;

  
  return (
    <Animated.View
      {...panResponder.panHandlers}
      style={[pan.getLayout(), styles.box]}>
      <TouchableOpacity
        activeOpacity={1}
        onPress={() => {
          navigation.navigate('Reels', {
            product_id: null,
            type: 'Back',
            reel_id: data?.reel?.id,
          });
        }}>
        <Video
          muted
          source={{
            uri: data?.reel?.media,
          }}
          style={styles.video}
          resizeMode="cover"
        />
      </TouchableOpacity>
    </Animated.View>
  );
};

export default DraggableVideo;
