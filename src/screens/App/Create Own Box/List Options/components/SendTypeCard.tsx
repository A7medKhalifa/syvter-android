import { View, Text, TouchableOpacity } from 'react-native'
import React from 'react'
import { Checked2, Unchecked } from 'assets/svgs'
import { styles } from '../styles'
import { useAppSelector } from 'store/store'
import { selectToFriendData } from 'store/general'
import { useNavigation } from '@react-navigation/native'
import CustomDatePicker from 'components/CustomDateTimePicker/RNTimePicker'
import { ShortFormatInArabic } from 'theme/HF'
import moment from 'moment'

const SendTimeCard = ({
  CheckedTime,
  setCheckedTime,
  date,
  setDate,
  calenderShow,
  setCalenderShow
}: {
  CheckedTime?: number
  setCheckedTime?: any
  date?: any;
  setDate?: any;
  calenderShow?: boolean
  setCalenderShow?: any
}) => {
  const FriendData = useAppSelector(selectToFriendData)
  const navigation = useNavigation<any>()
  const [selected, setSelected] = React.useState(false)
  React.useEffect(() => {
    calenderShow && setSelected(true)
  }, [calenderShow])
  return (
    <>
      <CustomDatePicker date={date} setDate={setDate} calenderShow={calenderShow} setCalenderShow={setCalenderShow} />
      <View style={styles.SendTypeCardContainer}>
        <TouchableOpacity activeOpacity={.8} onPress={() => { setCheckedTime(0) }} style={[styles.SendTypeCardRow, { gap: 20 }]}>
          <View style={styles.SendTypeCardTextContainer}>
            <Text style={styles.SendTypeCardTitle}>تحديد تاريخ استلام</Text>
            <Text style={styles.fees}>( رسوم 50ج )</Text>
            <TouchableOpacity activeOpacity={.8} onPress={() => { setCalenderShow(true) }} >
              <Text style={styles.DeliveredToPlace}>{moment(date)?.format('DD MMMM yyy')}</Text>
            </TouchableOpacity>
          </View>
          {CheckedTime == 0 ? <Checked2 /> : <Unchecked />}
        </TouchableOpacity>

        <View style={styles.divider} />

        <TouchableOpacity activeOpacity={.8} onPress={() => { setCheckedTime(1) }} style={[styles.SendTypeCardRow, { gap: 20 }]}>
          <View style={[styles.SendTypeCardTextContainer, { width: '85%' }]}>
            <Text style={styles.SendTypeCardTitle}>ارسال فى الموعد المتوقع</Text>
            <Text numberOfLines={1} style={[styles.DeliveredToPlace, { color: '#D8D8D8' }]}>من المتوقع الارسال خلال 3 ايام عمل ( شحن مجانى)</Text>
          </View>
          {CheckedTime == 1 ? <Checked2 /> : <Unchecked />}
        </TouchableOpacity>
      </View>
    </>

  )
}

export default SendTimeCard