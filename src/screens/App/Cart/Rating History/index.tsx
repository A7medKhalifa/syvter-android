import { View, Text, TouchableOpacity, FlatList, ScrollView, Platform } from 'react-native'
import React from 'react'
import LottieView from 'lottie-react-native'
import { BigLoader } from 'assets/lottie'
import { styles } from './styles'
import { SafeAreaView } from 'react-native-safe-area-context'
import Header from './components/Header'
import RatingBox from 'components/RatingBox'
import { selectRatingDetails } from 'store/app'
import { useAppDispatch, useAppSelector } from 'store/store'
import AppThunks from 'store/app/thunks'
import { useNavigation, useRoute } from '@react-navigation/native'
import { Colors } from 'theme/colors'
import { AirbnbRating } from 'react-native-ratings'
import ProgressCircle from 'react-native-progress-circle'
import Rate from './components/Rate'
import Button from 'components/Button'
import { isInt } from 'theme/HF'

const RatingHistoryScreen = () => {
  const { id }: any = useRoute().params
  const {navigate} = useNavigation<any>()
  const [loading, setLoading] = React.useState(true)
  const RatingDetails = useAppSelector(selectRatingDetails)
  const dispatch = useAppDispatch()
  React.useEffect(() => {
    setLoading(true)
    dispatch(AppThunks.doGetProductRate(id)).then(() => setLoading(false))
  }, [id])
  return (
    loading ?
      <View style={styles.LottieContainer}>
        <LottieView
          source={BigLoader}
          style={styles.Lottie}
          autoPlay
        />
      </View>
      :
      <SafeAreaView edges={['top']} style={styles.Container}>
        <Header />
        <ScrollView showsVerticalScrollIndicator={false}>
          <View style={styles.BoxesContainer}>
            <View style={styles.RatingBox2}>
              <Text style={styles.RatingBoxTitle}>تقيمات العملاء</Text>
              <Rate num={1} rate={loading == false && RatingDetails?.ratings_per_number["1"] ? RatingDetails?.ratings_per_number["1"] : 0} />
              <Rate num={2} rate={loading == false && RatingDetails?.ratings_per_number["2"] ? RatingDetails?.ratings_per_number["2"] : 0} />
              <Rate num={3} rate={loading == false && RatingDetails?.ratings_per_number["3"] ? RatingDetails?.ratings_per_number["3"] : 0} />
              <Rate num={4} rate={loading == false && RatingDetails?.ratings_per_number["4"] ? RatingDetails?.ratings_per_number["4"] : 0} />
              <Rate num={5} rate={loading == false && RatingDetails?.ratings_per_number["5"] ? RatingDetails?.ratings_per_number["5"] : 0} />
              {/*<Button Title='ضيف مراجعتك' onPress={() => navigate('Rate',{ata: SingleOrder?.products })}/>*/}
          
            </View>
            <View style={styles.RatingBox1}>
              <ProgressCircle
                percent={((RatingDetails?.average_rating == null ? 0 : RatingDetails?.average_rating) / 5) * 100}
                radius={30}
                borderWidth={5}
                color={Colors.primary}
                shadowColor="#e5e5e5"
                bgColor="#fff"
              >
                <Text style={[styles.RatingHeader]}>{RatingDetails?.average_rating == null ? 0 : isInt(RatingDetails?.average_rating) ? RatingDetails?.average_rating : RatingDetails?.average_rating?.toFixed(1)}</Text>
              </ProgressCircle>
              <AirbnbRating
                defaultRating={5 - RatingDetails?.average_rating}
                size={15}
                count={5}
                showRating={false}
                isDisabled={true}
                selectedColor={Colors.border2}
                unSelectedColor="#f1c40f"
                starContainerStyle={styles.starContainerStyle}
              />
              <Text style={styles.RatingBoxDes}>{RatingDetails?.ratings_with_comments + RatingDetails?.ratings_without_comments} تقييمًا و {RatingDetails?.ratings_with_comments} تعليقًا</Text>
            </View>
          </View>
          <View style={styles.Divider} />
          <FlatList
            data={RatingDetails?.ratings}
            scrollEnabled={false}
            renderItem={({ item }) => (<RatingBox item={item} />)}
            ItemSeparatorComponent={() => <View style={{ height: 15 }} />}
          />
          <View style={styles.Divider} />
        </ScrollView>
      </SafeAreaView>
  )
}

export default RatingHistoryScreen