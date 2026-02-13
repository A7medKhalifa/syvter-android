import {View, Text, Image} from 'react-native';
import React from 'react';
import {
  ActiveNotification,
  DeActiveNotification,
  ActiveCancleNorification,
  DeActiveCancleNorification,
  ActiveSuccessNorification,
  DeActiveSuccessNorification,
  ActiveReminderNorification,
  DeActiveReminderNorification,
} from 'assets/svgs';
import {styles} from '../styles';
import {DateFormatter} from 'theme/HF';

const NotificationCard = ({item}: {item?: any}) => {  
  return (
    <>
      <View style={styles.CardContainer}>
        <View style={styles.secCardContainer}>
          <View style={styles.TextContainer}>
            <View style={styles.TextHeaderContainer}>
              <Text style={styles.Date}>{DateFormatter(item?.created_at)}</Text>
              <Text style={styles.HeadTitle}>{item?.title}</Text>
            </View>
            <Text style={styles.Description}>{item?.description}</Text>
            {item?.image && (
              <Image source={{uri: item?.image}} style={styles.Image} />
            )}
          </View>
          {item?.seen == 0 ? (
            item?.type == 6 ? (
              <ActiveCancleNorification />
            ) : item?.type == 5 ? (
              <ActiveReminderNorification />
            ) : item?.type == 3 ? (
              <ActiveSuccessNorification />
            ) : (
              <ActiveNotification />
            )
          ) : item?.type == 6 ? (
            <DeActiveCancleNorification />
          ) : item?.type == 5 ? (
            <DeActiveReminderNorification />
          ) : item?.type == 3 ? (
            <DeActiveSuccessNorification />
          ) : (
            <DeActiveNotification />
          )}
        </View>
      </View>
    </>
  );
};

export default NotificationCard;
