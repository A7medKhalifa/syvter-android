import React from 'react'
import { SafeAreaView } from 'react-native-safe-area-context'
import { styles } from './styles'
import { Animated, Image, StatusBar } from 'react-native'
import { Logo } from 'assets/images'
import { Colors } from 'theme/colors'
import { useAppDispatch } from 'store/store'
import GeneralSlice from 'store/general'

const SplashScreen = () => {
    const dispatch = useAppDispatch()
    const fadeAnim = React.useRef(new Animated.Value(0)).current;
    React.useEffect(() => {
        dispatch(GeneralSlice.changeBack(false))
        Animated.timing(fadeAnim, {
            toValue: 1,
            duration: 3000,
            useNativeDriver: true,
        }).start();
    }, [])
    return (
        <SafeAreaView style={styles.Container}>
            <StatusBar backgroundColor={Colors.primary} barStyle={'light-content'} />
            <Animated.View style={{ opacity: fadeAnim }}>
                <Image source={Logo} style={styles.Logo} />
            </Animated.View>
        </SafeAreaView>
    )
}

export default SplashScreen