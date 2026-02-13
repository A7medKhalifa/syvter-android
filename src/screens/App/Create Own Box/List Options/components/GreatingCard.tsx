import { View, Text, TouchableOpacity, FlatList, Image } from 'react-native'
import React from 'react'
import { Checked2, ToFriend, Unchecked, ToMyAddress, ActiveToggle, DownArrow, DeActiveToggle } from 'assets/svgs'
import { styles } from '../styles'
import { useAppSelector } from 'store/store'
import { selectUserData } from 'store/auth'
import { selectGiftCards, selectToFriendData } from 'store/general'
import { useNavigation } from '@react-navigation/native'

const GreatingCard = ({
  CheckedGreeting,
  setCheckedGreeting,
  setGreetingCardInd,
  GreetingCardInd
}: {
  CheckedGreeting?: boolean
  setCheckedGreeting?: any;
  setGreetingCardInd?: any;
  GreetingCardInd?: any
}) => {
  const UserData = useAppSelector(selectUserData)
  const GiftCards = useAppSelector(selectGiftCards)
  const FriendData = useAppSelector(selectToFriendData)
  const navigation = useNavigation<any>()
  return (
    <View style={styles.SendTypeCardContainer}>
      <View style={CheckedGreeting ? styles.RowBettwen : styles.RowBettwen3}>
        {CheckedGreeting && <DownArrow />}
        <View style={styles.SendTypeCardRow}>
          <Text style={[styles.SendTypeCardTitle, { marginTop: -3 }]}>اختر بطاقة تهنئة</Text>
          <TouchableOpacity activeOpacity={.8} onPress={() => { setCheckedGreeting((v: boolean) => !v) }}>
            {
              CheckedGreeting ?
                <ActiveToggle width={40} />
                :
                <DeActiveToggle width={40} />
            }
          </TouchableOpacity>
        </View>
      </View>
      {
        CheckedGreeting &&
        <>
          <View style={styles.divider} />
          <FlatList
            horizontal
            style={styles.FlatListStyle}
            data={GiftCards}
            showsHorizontalScrollIndicator={false}
            ItemSeparatorComponent={() => <View style={{ width: 10 }} />}
            renderItem={({ item, index }) => (
              <TouchableOpacity onPress={() => { setGreetingCardInd(index) }} activeOpacity={.8} style={GreetingCardInd != index ? styles.CardImageContainer2 : styles.CardImageContainer} >
                <Image source={{ uri: item?.image }} style={styles.CardImage} />
              </TouchableOpacity>
            )}
          />
        </>
      }


    </View>
  )
}

export default GreatingCard