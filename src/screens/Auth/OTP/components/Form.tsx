import { Text, View } from 'react-native'
import React from 'react'
import { CodeField, Cursor, useBlurOnFulfill, useClearByFocusCell } from 'react-native-confirmation-code-field';
import { styles } from '../styles';
import Button from 'components/Button';
import { Colors } from 'theme/colors';
import { leftFillNum } from 'theme/HF';
import SuccesVerify from './SuccesVerify';
import AuthThunks from 'store/auth/thunks';
import { useAppDispatch, useAppSelector } from 'store/store';
import { selectDoneOTP, selectVerified } from 'store/auth';
import { useNavigation } from '@react-navigation/native';

const Form = ({ mobile, type }: any) => {
    const navigation = useNavigation<any>()
    const dispatch = useAppDispatch()
    const CELL_COUNT = 4;
    const [value, setValue] = React.useState('');
    const [minutes, setMinutes] = React.useState(0);
    const [seconds, setSeconds] = React.useState(59);
    const [props, getCellOnLayoutHandler] = useClearByFocusCell({ value, setValue });
    const [isSuccess, setIsSuccess] = React.useState(false)
    const [load, setLoad] = React.useState(false)
    const ref = useBlurOnFulfill({ value, cellCount: CELL_COUNT });
    const Verified = useAppSelector(selectVerified)
    const DoneOTP = useAppSelector(selectDoneOTP)

    React.useEffect(() => {
        const interval = setInterval(() => {
            if (seconds > 0) {
                setSeconds(seconds - 1);
            }
            if (seconds === 0) {
                if (minutes === 0) {
                    clearInterval(interval);
                } else {
                    setSeconds(59);
                    setMinutes(minutes - 1);
                }
            }
        }, 1000);
        return () => {
            clearInterval(interval);
        };
    }, [seconds])
    const ResendOTP = () => {
        const data = {
            mobile: mobile,
        }
        dispatch(AuthThunks.doForgetPassword(data))
        setSeconds(59)
    }

    const ActiveAccount = () => {
        setLoad(true)
        const data = {
            mobile: mobile,
            code: value,
            type: type == 'not' ? 'verify' : 'reset'
        }
        dispatch(AuthThunks.doVerifyOTP(data)).then(() => {
            setLoad(false)
        })
    }
    React.useEffect(() => {
        (Verified && type != 'not') && navigation.navigate('ResetPassword', { mobile })
    }, [Verified])
    React.useEffect(() => {
        DoneOTP && setIsSuccess(true)
    }, [DoneOTP])
    return (
        <>
            <SuccesVerify isVisible={isSuccess} setIsVisable={setIsSuccess} />
            <CodeField
                ref={ref}
                {...props}
                value={value}
                onChangeText={setValue}
                cellCount={CELL_COUNT}
                rootStyle={{ paddingHorizontal: 25 }}
                keyboardType="number-pad"
                textContentType="oneTimeCode"
                renderCell={({ index, symbol, isFocused }) => (
                    <View
                        onLayout={getCellOnLayoutHandler(index)}
                        key={index}
                        style={[styles.cellRoot, isFocused && styles.focusCell,]}>
                        <Text style={styles.cellText}>{symbol || (isFocused ? <Cursor /> : null)}</Text>
                    </View>
                )}
            />
            <Text style={styles.Resend1}>لم أتلق الرمز ( <Text style={styles.Resend2}>{leftFillNum(minutes, 2)}:{leftFillNum(seconds, 2)}</Text><Text> ) <Text disabled={seconds != 0} onPress={() => ResendOTP()} style={{ color: seconds != 0 ? Colors.dWhite : Colors.primary }}> اعادة الارسال</Text></Text></Text>
            <Button
                load={load}
                disabled={value.length < 4}
                Title='تاكيد'
                onPress={() => { ActiveAccount() }}
                style={{ marginTop: 40 }}
            />
        </>
    )
}

export default Form