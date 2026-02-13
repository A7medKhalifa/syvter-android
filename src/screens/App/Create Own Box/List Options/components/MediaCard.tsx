import {View, Text, TouchableOpacity, FlatList, Image} from 'react-native';
import React from 'react';
import {
  ActiveToggle,
  DownArrow,
  DeActiveToggle,
  SelectVideo,
  DeleteGiftVideo,
  DeleteGiftPic,
  SelectPic,
} from 'assets/svgs';
import {styles} from '../styles';
import {
  generateRandomNumbers,
  pickImageFromGallary,
  pickVideoFromGallary,
} from 'theme/HF';
import {useAppDispatch} from 'store/store';
import ProgressBar from './Progress';
import {Colors} from 'theme/colors';
import GeneralSlice from 'store/general';

const MediaCard = ({
  CheckedMedia,
  setCheckedMedia,
  media,
  setMedia,
  load,
  setLoad,
  uploaded,
  setUploaded,
  setMediaType,
  mediaType,
}: {
  CheckedMedia?: boolean;
  setCheckedMedia?: any;
  media?: any;
  setMedia?: any;
  load: boolean;
  setLoad: any;
  uploaded: boolean;
  setUploaded: any;
  setMediaType?: any;
  mediaType?: any;
}) => {
  const dispatch = useAppDispatch();

  return (
    <View style={styles.SendTypeCardContainer}>
      <View style={CheckedMedia ? styles.RowBettwen : styles.RowBettwen3}>
        {CheckedMedia && <DownArrow />}
        <View style={styles.SendTypeCardRow}>
          <Text style={[styles.SendTypeCardTitle, {marginTop: -3}]}>
            اختر ارسال مرفقات مع البوكس
          </Text>
          <TouchableOpacity
            activeOpacity={0.8}
            onPress={() => {
              setCheckedMedia((v: boolean) => !v);
            }}>
            {CheckedMedia ? (
              <ActiveToggle width={40} />
            ) : (
              <DeActiveToggle width={40} />
            )}
          </TouchableOpacity>
        </View>
      </View>
      {CheckedMedia && (
        <>
          <View style={styles.divider} />
          <View style={styles.RowBettwen2}>
            <TouchableOpacity
              activeOpacity={0.8}
              onPress={() => {
                setMedia({});
                setMediaType('video');
                dispatch(GeneralSlice.changeFile(null));
                pickVideoFromGallary(dispatch, setMedia, setLoad, true);
              }}
              style={[
                styles.MediaButtonContainer,
                {
                  borderColor:
                    (uploaded
                      ? media?.uri != undefined
                      : media?.filename != undefined) && mediaType == 'video'
                      ? '#12D18E'
                      : Colors.primary,
                  paddingVertical:
                    (uploaded
                      ? media?.uri != undefined
                      : media?.filename != undefined) && mediaType == 'video'
                      ? 10
                      : 20,
                },
              ]}>
              <SelectVideo
                disabled={
                  (uploaded
                    ? media?.uri != undefined
                    : media?.filename != undefined) || load
                }
                width={'49%'}
              />
              {load && mediaType == 'video' ? (
                <ProgressBar
                  targetNumber={100}
                  duration={1}
                  stopPercentages={generateRandomNumbers()}
                  pauseDurations={[1000, 1000]} // Pause durations between each stop
                />
              ) : (uploaded
                  ? media?.uri != undefined
                  : media?.filename != undefined) && mediaType == 'video' ? (
                <Text style={styles.MediaButtonTextSuccess}></Text>
              ) : (
                <Text style={styles.MediaButtonText}>اضغط لرفع الفيديو</Text>
              )}
              {(uploaded
                ? media?.uri != undefined
                : media?.filename != undefined) &&
                load == false &&
                mediaType == 'video' && (
                  <View style={[styles.RowBettwen2]}>
                    <TouchableOpacity
                      activeOpacity={0.8}
                      onPress={() => {
                        setMedia({});
                        dispatch(GeneralSlice.changeFile(null));
                        setUploaded(false);
                      }}>
                      <DeleteGiftVideo />
                    </TouchableOpacity>
                  </View>
                )}
              {(uploaded
                ? media?.uri != undefined
                : media?.filename != undefined) &&
                load == false &&
                mediaType == 'video' && <View style={{height: 10}} />}
            </TouchableOpacity>
            <TouchableOpacity
              onPress={() => {
                setMedia({});
                setMediaType('image');
                pickImageFromGallary(setMedia, false, 1, dispatch, setLoad);
              }}
              activeOpacity={0.8}
              style={[
                styles.MediaButtonContainer,
                {
                  borderColor:
                    (uploaded
                      ? media?.uri != undefined
                      : media?.filename != undefined) && mediaType == 'image'
                      ? '#12D18E'
                      : Colors.primary,
                  paddingVertical:
                    (uploaded
                      ? media?.uri != undefined
                      : media?.filename != undefined) && mediaType == 'image'
                      ? 10
                      : 20,
                },
              ]}>
              <SelectPic
                disabled={
                  (uploaded
                    ? media?.uri != undefined
                    : media?.filename != undefined) || load
                }
                width={'49%'}
              />
              {load && mediaType == 'image' ? (
                <ProgressBar
                  type="image"
                  targetNumber={100}
                  duration={1}
                  stopPercentages={generateRandomNumbers()}
                  pauseDurations={[1000, 1000]} // Pause durations between each stop
                />
              ) : (uploaded
                  ? media?.uri != undefined
                  : media?.filename != undefined) && mediaType == 'image' ? (
                <Text style={styles.MediaButtonTextSuccess}> </Text>
              ) : (
                <Text style={styles.MediaButtonText}>اضغط لرفع الصوره</Text>
              )}
              {(uploaded
                ? media?.uri != undefined
                : media?.filename != undefined) &&
                load == false &&
                mediaType == 'image' && (
                  <View style={[styles.RowBettwen2]}>
                    <TouchableOpacity
                      activeOpacity={0.8}
                      onPress={() => {
                        setMedia({});
                        dispatch(GeneralSlice.changeFile(null));
                        setUploaded(false);
                      }}>
                      <DeleteGiftPic />
                    </TouchableOpacity>
                  </View>
                )}
              {(uploaded
                ? media?.uri != undefined
                : media?.filename != undefined) &&
                load == false &&
                mediaType == 'image' && <View style={{height: 10}} />}
            </TouchableOpacity>
          </View>
        </>
      )}
    </View>
  );
};

export default MediaCard;
