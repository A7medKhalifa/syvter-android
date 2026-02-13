import {View, Text, TouchableOpacity} from 'react-native';
import React from 'react';
import {BackArrow, CART1} from 'assets/svgs';
import {styles} from './styles';
import {Colors} from 'theme/colors';
import {useNavigation} from '@react-navigation/native';

const TitleBackHeader = ({
  Title,
  light,
  reward,
  onPress,
  onPress2,
}: {
  Title?: string;
  light?: boolean;
  reward?: boolean;
  onPress?: () => void;
  onPress2?: () => void;
}) => {
  const {goBack, navigate} = useNavigation<any>();
  return (
    <View style={styles.Container}>
      {reward ? (
        <TouchableOpacity
          onPress={onPress2}
          activeOpacity={0.8}
          style={styles.BackButton}>
          <CART1 />
        </TouchableOpacity>
      ) : (
        <View style={styles.FakeView} />
      )}
      <Text style={[styles.Title, {color: light ? Colors.white : 'black'}]}>
        {Title}
      </Text>
      <TouchableOpacity
        onPress={onPress ? onPress : () => goBack()}
        activeOpacity={0.8}
        style={styles.BackButton}>
        <BackArrow stroke={light ? Colors.white : 'black'} />
      </TouchableOpacity>
    </View>
  );
};

export default TitleBackHeader;
