import { View, Text, TouchableOpacity, Animated, Dimensions, TextInput } from 'react-native'
import React from 'react'
import { styles } from './styles'
import { BackArrow, Filter, Search } from 'assets/svgs'
import { Colors } from 'theme/colors'
import { useNavigation } from '@react-navigation/native'
import GeneralThunks from 'store/general/thunks'
import { useAppDispatch } from 'store/store'
import GeneralSlice from 'store/general'
const { width } = Dimensions.get('screen')

const SearchHeader = ({
    value,
    setLoad
}: {
    value?: string;
    setLoad?: any
}) => {
    const dispatch = useAppDispatch()
    const { goBack, navigate }: any = useNavigation()
    const inputRef = React.useRef<any>(null)
    const BackWidth = new Animated.Value(width * .15)
    const SearchWidth = new Animated.Value(width * .725)


    React.useEffect(() => {
        dispatch(GeneralSlice.changeSearchResults([]))
        const timer = setTimeout(() => {
            dispatch(GeneralThunks.doSearchInBoxes({
                search: value
            })).then(() => {
                setLoad(false)
            })
        }, 500)
        return () => clearTimeout(timer)
    }, [value])
    return (
        <View style={styles.container}>
            <Animated.View style={{ width: SearchWidth }}>
                <TouchableOpacity activeOpacity={.8} style={styles.SearchContainer}>
                    <TouchableOpacity activeOpacity={.8} onPress={() => navigate('Filter')} style={styles.FilterContainer}>
                        <Filter />
                    </TouchableOpacity>
                    <View style={styles.TextContainer}>
                        {/* {!v ? */}
                        <TextInput
                            ref={inputRef}
                            value={value}
                            placeholder='بحث'
                            placeholderTextColor={Colors.ddWhite}
                            style={styles.Input}
                            onChangeText={(val: any) => dispatch(GeneralSlice.changeSearchTitle(val))}
                        />
                        {/* //     :
                        //     <Text style={styles.SearchTitle}>بحث</Text>
                        // } */}
                        {/* <Search /> */}
                    </View>
                </TouchableOpacity>
            </Animated.View>

            <Animated.View style={{ width: BackWidth }}>
                <TouchableOpacity onPress={() => goBack()} activeOpacity={.8} style={styles.BackButton}>
                    <BackArrow stroke="black" />
                </TouchableOpacity>
            </Animated.View>
        </View >
    )
}

export default SearchHeader