import {
  View,
  Text,
  TextInputProps,
  TouchableOpacity,
  FlatList,
} from 'react-native';
import React from 'react';
import {styles} from './styles';
import {Chevron} from 'assets/svgs';
import ReactNativeModal from 'react-native-modal';

const CustomDropDown = ({
  Label,
  data,
  disabled,
  setValue,
}: {
  data?: any;
  Label?: any;
  disabled?: boolean;
  setValue?: any;
} & TextInputProps) => {
  const [visable, setVisable] = React.useState<boolean>(false);
  const [selcted, setSelectedIndex] = React.useState<number>();
  React.useEffect(() => {
    setSelectedIndex(undefined);
  }, [disabled]);

  return (
    <>
      <TouchableOpacity
        disabled={disabled}
        activeOpacity={0.8}
        onPress={() => setVisable(true)}
        style={styles.DropDownContainer}>
        <Chevron />
        <Text style={styles.DropDownText}>
          {selcted == undefined ? Label : data[selcted]?.value}
        </Text>
        {/* {(Label?.toLowerCase() == 'اللون' || Label?.toLowerCase() == 'color') && <View style={styles.DropDownColor} />} */}
      </TouchableOpacity>
      <ReactNativeModal
        isVisible={visable}
        onBackdropPress={() => setVisable(false)}
        onBackButtonPress={() => setVisable(false)}
        style={styles.ReactNativeModal}>
        <View style={styles.ModalContainer}>
          <FlatList
            showsVerticalScrollIndicator={false}
            ItemSeparatorComponent={() => <View style={styles.Separator} />}
            data={data}
            renderItem={({item, index}) => (
              <TouchableOpacity
                onPress={() => {
                  setSelectedIndex(index);
                  setVisable(false);
                  setValue(item);
                }}
                activeOpacity={0.8}
                style={styles.DataContainer}>
                <View style={styles.Circle}>
                  {index == selcted && <View style={styles.SmallCircle} />}
                </View>
                <Text style={styles.ModalText}>{item?.value}</Text>
              </TouchableOpacity>
            )}
          />
        </View>
      </ReactNativeModal>
    </>
  );
};

export default CustomDropDown;
