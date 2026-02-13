import { FlatList, ScrollView } from 'react-native'
import React from 'react'
import { SafeAreaView } from 'react-native-safe-area-context'
import { styles } from './styles'
import TitleBackHeader from 'components/TitleBackHeader'
import { CondetionsButton } from 'assets/svgs'
import LoyalityCard from 'components/LoyalityCard'
import { useAppSelector } from 'store/store'
import { selectRewards } from 'store/app'

const AllProductsScreen = () => {
    const Rewards = useAppSelector(selectRewards)
    return (
        <SafeAreaView edges={['top']} style={styles.Container}>
            <ScrollView showsVerticalScrollIndicator={false}>
                <TitleBackHeader Title='منتجات التوفير' />
                <FlatList
                    numColumns={2}
                    data={Rewards}
                    columnWrapperStyle={styles.columnWrapperStyle}
                    style={styles.FlatListContainer}
                    renderItem={({item}) => (<LoyalityCard item={item} style={styles.Card} />)}
                    showsHorizontalScrollIndicator={false}
                />
                <CondetionsButton width={'100%'} />
            </ScrollView>
        </SafeAreaView>
    )
}

export default AllProductsScreen