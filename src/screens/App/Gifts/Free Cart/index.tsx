import React from 'react'
import { View, ScrollView, Text, } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'
import { styles } from './styles'
import Header from './Components/Header'
import { FlatList } from 'react-native'
import Button from 'components/Button'
import { useAppDispatch, useAppSelector } from 'store/store'
import { useNavigation } from '@react-navigation/core'
import AppThunks from 'store/app/thunks'
import SkeletonContent from '@l7aromeo/react-native-skeleton-content-nonexpo'
import { Colors } from 'theme/colors'
import { selectAdded, selectRewardCartData } from 'store/app'
import { selectIsAuth, selectUserData } from 'store/auth'
import GeneralSlice from 'store/general'
import TitleBackHeader from 'components/TitleBackHeader'
import FreeCartBoxCard from 'components/FreeCartBoxCard'
import LottieView from 'lottie-react-native'
import { EmptyCart } from 'assets/lottie'
import SuccessPay from './Components/SuccessPay'
import AuthThunks from 'store/auth/thunks'


const FreeCartScreen = () => {
  const dispatch = useAppDispatch()
  const navigation = useNavigation<any>()
  const Data = useAppSelector(selectRewardCartData)
  const user = useAppSelector(selectUserData)
  const isAuth = useAppSelector(selectIsAuth)
  const Added = useAppSelector(selectAdded)
  const [loading, setLoading] = React.useState(true)
  const [addLoader, setAddLoader] = React.useState(false)

  React.useEffect(() => {
    const RenderFunction = navigation.addListener('focus', () => {
      setLoading(true)
      dispatch(AppThunks.doGetRewardCart()).then(() => setLoading(false))
    })
    return RenderFunction
  }, [navigation])


  const _AddToOrder = () => {
    setAddLoader(true)
    const dataToSend = {
      type: 2, // 0 Normal, 1: To Friend, 2: Free Rewards
      address_id: user?.main_address?.id,
      date_type: 0, // 0 Normal - 1 Different Date
      date: null, // nullable, required if date_type: 1
      promo_code: 0, // 0 - 1
      code: null, // nullable
      attachment: 0, // 0 - 1
      media: null, // nullable - file upload
      gift_card: 0, // 0 - 1
      gift_card_id: null, // id from array, nullable
      payment_type: 2, // 1 Online VISA, 2 CASH
      products: Data,
      promo_discount: null
    }
    dispatch(GeneralSlice.changeBack(true))
    dispatch(AppThunks.doAddToOrder(dataToSend)).then(() => {
      dispatch(AuthThunks.doGetMyProfile())
      setAddLoader(false)
    })
  }
  return (
    <>
      <SafeAreaView edges={['top']} style={styles.Container}>
        <SuccessPay isVisible={Added} />
        <TitleBackHeader Title='سلة منتجات التوفير' />
        <View style={{ height: 15 }} />
        <Header />
        {(Data?.length != 0 && loading == false) && <View style={styles.divider} />}
        <ScrollView showsVerticalScrollIndicator={false}>
          {
            ((Data?.length == 0 && loading == false) || !isAuth)
              ?
              <View style={styles.LottieContainer}>
                <LottieView
                  source={EmptyCart}
                  style={styles.Lottie}
                  autoPlay={true}
                />
                <Text style={styles.EmptyCartTitle}>السلة فاضية!</Text>
              </View>
              :
              (
                loading ?
                  <FlatList
                    data={[1, 2, 3, 4]}
                    scrollEnabled={false}
                    showsVerticalScrollIndicator={false}
                    ItemSeparatorComponent={() => <View style={styles.separetor} />}
                    renderItem={() => (
                      <SkeletonContent
                        containerStyle={styles.containerStyle}
                        highlightColor={Colors.lwhite}
                        boneColor={Colors.lwhite}
                        animationDirection="horizontalLeft"
                        layout={[styles.layout2]}
                        isLoading={loading}
                      />
                    )}
                  />
                  :
                  <FlatList
                    scrollEnabled={false}
                    style={{ marginTop: 5 }}
                    showsVerticalScrollIndicator={false}
                    data={Data}
                    ItemSeparatorComponent={() => <View style={styles.divider} />}
                    renderItem={({ item }) => (<FreeCartBoxCard item={item} />)}
                  />
              )
          }
          <View style={{ height: 20 }} />
        </ScrollView>
        {(Data?.length != 0 && loading == false) && <Button
          load={addLoader}
          Title='إتمام عملية الشراء'
          onPress={() => { _AddToOrder() }}
          style={styles.CartMethods}
        />}
      </SafeAreaView >
    </>
  )
}

export default FreeCartScreen