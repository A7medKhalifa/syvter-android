import { Text, TextStyle, TouchableOpacity, ViewStyle } from 'react-native'
import React from 'react'
import { styles } from './styles'
import LottieView from 'lottie-react-native'
import { ButtonLoading } from 'assets/lottie'
import { Colors } from 'theme/colors'

const Button = ({
    Title,
    onPress,
    disabled,
    style,
    load,
    Error,
    NotFill,
    TitleStyle
}: {
    Title: string;
    disabled?: boolean;
    onPress: () => void;
    style?: ViewStyle;
    load?: boolean;
    Error?: boolean;
    NotFill?: boolean;
    TitleStyle?: TextStyle
}) => {
    return (
        Error ?
            <TouchableOpacity disabled={load || disabled} activeOpacity={.9} onPress={onPress} style={[styles.ErrorContainer, style]}>
                {
                    load ?
                        <LottieView
                            source={ButtonLoading}
                            style={styles.loader}
                            autoPlay
                        />
                        :
                        <Text style={[styles.Title, TitleStyle]}>{Title}</Text>
                }
            </TouchableOpacity>
            :
            !NotFill ?
                <TouchableOpacity disabled={load || disabled} activeOpacity={.9} onPress={onPress} style={[{ backgroundColor: disabled ? Colors.border2 : Colors.primary, }, styles.container, style]}>
                    {
                        load ?
                            <LottieView
                                source={ButtonLoading}
                                style={styles.loader}
                                autoPlay
                            />
                            :
                            <Text style={[styles.Title, TitleStyle]}>{Title}</Text>
                        }
                </TouchableOpacity>
                :
                <TouchableOpacity disabled={load || disabled} activeOpacity={.9} onPress={onPress} style={[styles.NotFillContainer, style]}>
                    {
                        load ?
                            <LottieView
                                source={ButtonLoading}
                                style={styles.loader}
                                autoPlay
                            />
                            :
                            <Text style={styles.NotFillTitle}>{Title}</Text>
                    }
                </TouchableOpacity>
    )
}

export default Button