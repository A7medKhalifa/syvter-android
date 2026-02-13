import { Text, ScrollView, FlatList, Image, TouchableOpacity } from 'react-native'
import React from 'react'
import { SafeAreaView } from 'react-native-safe-area-context'
import { styles } from './styles'
import TitleBackHeader from 'components/TitleBackHeader'
import { SupportList } from 'theme/Dummy'
import { useNavigation } from '@react-navigation/native'

const SupportCenterScreen = () => {
    const navigation = useNavigation<any>()
    return (
        <SafeAreaView edges={['top']} style={styles.Container}>
            <ScrollView showsVerticalScrollIndicator={false}>
                <TitleBackHeader Title='مركز المساعدة' />
                <Text style={styles.Title}>اختيار طريقة المساعدة المناسبة</Text>
                <FlatList
                    scrollEnabled={false}
                    style={styles.Flatlist}
                    data={SupportList}
                    renderItem={({ item }) => (
                        <TouchableOpacity activeOpacity={.8} onPress={item?.Link ? item?.fun : () => navigation.navigate(item?.fun)}>
                            <Image source={item?.Image} style={styles.Button} />
                        </TouchableOpacity>
                    )}
                />
            </ScrollView>
        </SafeAreaView>
    )
}

export default SupportCenterScreen