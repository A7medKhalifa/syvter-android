import { View, Text, Image, TouchableOpacity, FlatList } from 'react-native'
import React from 'react'
import ReactNativeModal from 'react-native-modal'
import { styles } from '../styles'
import { CloseModal } from 'assets/svgs'
import { useAppSelector } from 'store/store'
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view'
import { selectGiftCards } from 'store/general'
import Button from 'components/Button'

const AllBanners = ({
    isVisible,
    setIsVisible,
    setGreetingCardInd,
    GreetingCardInd
}: {
    isVisible?: boolean;
    setIsVisible?: any;
    setGreetingCardInd?: any;
    GreetingCardInd?: any
}) => {
    const GiftCards = useAppSelector(selectGiftCards)
    return (
        <ReactNativeModal
            animationIn={'fadeInUp'}
            isVisible={isVisible}
            onBackButtonPress={() => setIsVisible(false)}
            onBackdropPress={() => setIsVisible(false)}
            style={styles.ItemModalContainer} >
            <View style={styles.Modal}>
                <TouchableOpacity activeOpacity={.8} onPress={() => { setIsVisible(false); setGreetingCardInd(null) }} style={styles.CloseButton}>
                    <CloseModal stroke="#fff" height={30} width={30} />
                </TouchableOpacity>
                <Text style={styles.ModalTitle}>اختر كارت التهنئة</Text>
                <KeyboardAwareScrollView showsVerticalScrollIndicator={false} scrollEnabled >
                    <FlatList
                        scrollEnabled={false}
                        style={{ marginHorizontal: 10, marginVertical: 30 }}
                        numColumns={2}
                        columnWrapperStyle={styles.columnWrapperStyle}
                        data={GiftCards}
                        ItemSeparatorComponent={() => <View style={styles.MainDivider} />}
                        renderItem={({ item, index }) =>
                            <TouchableOpacity onPress={() => { setGreetingCardInd(index) }} activeOpacity={.8} style={GreetingCardInd != index ? styles.CardImageContainerItem2 : styles.CardImageContainerItem} >
                                <Image source={{ uri: item?.image }} style={styles.ItemImage} />
                            </TouchableOpacity>
                        }
                    />
                </KeyboardAwareScrollView>
                <Button Title='تأكيد' onPress={() => { setGreetingCardInd(null); setIsVisible(false) }} />
            </View>
        </ReactNativeModal>
    )
}

export default AllBanners