import { Text, TextStyle, TouchableOpacity, ViewStyle } from 'react-native'
import React from 'react'
import { styles } from './styles'
import LottieView from 'lottie-react-native'
import { ButtonLoading } from 'assets/lottie'
import { Colors } from 'theme/colors'
import { Bag } from 'assets/svgs'

const AddCartButton = ({
    onPress,
    disabled,
    style,
    load,
    fontStyle,
    title
}: {
    disabled?: boolean;
    onPress?: () => void;
    style?: ViewStyle;
    load?: boolean;
    fontStyle?: TextStyle,
    title?: string
}) => {
    return (
        <TouchableOpacity disabled={load || disabled} activeOpacity={.9} onPress={onPress} style={[{ backgroundColor: disabled ? Colors.border2 : Colors.primary, }, styles.container, style]}>
            {
                load ?
                    <LottieView
                        source={ButtonLoading}
                        style={styles.loader}
                        autoPlay
                    />
                    :
                    <>
                        <Bag style={{ marginRight: 5 }} />
                        <Text style={[styles.Title, fontStyle]}>{title ? title : 'اضف للسلة'}</Text>
                    </>
            }
        </TouchableOpacity>
    )
}

export default AddCartButton