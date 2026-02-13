import { StyleSheet, View, TextInputProps, StyleProp, TextStyle, ViewStyle, Platform, TouchableOpacity, Button } from 'react-native'
import React, { useState } from 'react'
import { Colors } from 'theme/colors';
import DateTimePicker from "@react-native-community/datetimepicker";
import moment from "moment";
import Modal from 'react-native-modal'
import Fonts from 'theme/fonsFamily';

const CustomDatePicker = ({
    calenderShow,
    setCalenderShow,
    setDate,
    date
}: {
    calenderShow?: boolean
    setCalenderShow?: any;
    setDate?: any;
    date?: any
}) => {
    let tomorrow = new Date();
    tomorrow?.setUTCDate(tomorrow?.getUTCDate() + 3);


    const onChange = (event: any, value: any) => {
        let Format = moment(value).format(
            'YYYY/MM/DD'
        )
        setDate(value)
        if (Platform.OS === 'android') {
            setCalenderShow(false)
            // setFieldValue(name.replace(/\s/g, ''), Format)
        } else {
            // setFieldValue(name.replace(/\s/g, ''), Format)
        }
    };
    return (
        <View style={[styles.container,]}>
            {Platform.OS == 'ios' ?
                <Modal isVisible={calenderShow} style={styles.Modal} >
                    <View style={styles.Calendar}>
                        <DateTimePicker
                            minimumDate={tomorrow}
                            value={date}
                            mode={'date'}
                            display={'spinner'}
                            is24Hour={true}
                            onChange={onChange}
                            textColor={Colors.black}
                            locale='en'
                            style={{
                                // height: 70
                            }}
                        />
                        <Button title="أختر" onPress={() => setCalenderShow(false)} />
                    </View>
                </Modal>
                :
                calenderShow &&
                <DateTimePicker
                    value={date}
                    maximumDate={(new Date())}
                    mode={'date'}
                    display={'default'}
                    is24Hour={true}
                    onChange={onChange}
                />
            }
        </View>
    )
}

export default CustomDatePicker

const styles = StyleSheet.create({
    container: {
        width: '100%',
    },
    Modal: {
        alignItems: 'center',
        justifyContent: 'center'
    },
    Calendar: {
        paddingVertical: 20,
        width: '100%',
        backgroundColor: '#fff',
        borderRadius: 15,
        fontFamily: Fonts.ArabicBold
    }
})