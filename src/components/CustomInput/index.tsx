import { View, Text, TextInputProps, TouchableOpacity } from 'react-native'
import React from 'react'
import { Colors } from 'theme/colors'
import { EyeSlash, Lock, User } from 'assets/svgs'
import { TextInput } from 'react-native'
import { styles } from './styles'

const CustomInput = ({
    Label,
    values,
    handleChange,
    handleBlur,
    touched,
    errors,
    placeholder,
    secureTextEntry,
    maxLength,
    rightIcon,
    ...props
}: {
    Label?: any;
    values: any;
    handleChange: any;
    handleBlur?: any;
    touched?: any;
    errors?: any;
    secureTextEntry?: boolean;
    maxLength?: number;
    rightIcon?: any
} & TextInputProps) => {
    const [secure, setSecure] = React.useState(true)
    return (
        <>
            <View style={[styles.Container, { marginBottom: (errors[Label] && touched[Label]) ? 12 : 20, borderColor: (errors[Label] && touched[Label]) ? Colors.error : Colors.border, backgroundColor: (errors[Label] && touched[Label]) ? Colors.tommeto : Colors.white }]}>
                {secureTextEntry
                    &&
                    <TouchableOpacity onPress={() => { setSecure(secure => !secure) }} activeOpacity={.8} style={styles.IconContainer}>
                        {
                            !secure ? <EyeSlash /> : <EyeSlash />
                        }
                    </TouchableOpacity>
                }
                <TextInput
                    {...props}
                    multiline={false}
                    value={values[Label]}
                    numberOfLines={1}
                    placeholder={placeholder}
                    maxLength={maxLength}
                    style={[styles.Input, { width: secureTextEntry ? '80%' : '90%', }]}
                    placeholderTextColor={Colors.dWhite}
                    secureTextEntry={secureTextEntry ? secure : false}
                    onChangeText={handleChange(Label)}
                />
                <View style={styles.IconContainer}>
                    {rightIcon ? rightIcon : Label?.toLowerCase()?.includes('password') ? <Lock /> : Label == 'name' && <User />}
                </View>
            </View>
            {
                (errors[Label] && touched[Label]) && (
                    <Text style={[styles.error]}>{errors[Label]}</Text>
                )
            }
        </>

    )
}

export default CustomInput