import { View, Text, TextInputProps, TouchableOpacity, Platform, FlatList } from 'react-native'
import React from 'react'
import { styles } from './styles';
import { Chevron } from 'assets/svgs';
import ReactNativeModal from 'react-native-modal';
import { Colors } from 'theme/colors';

const DropDown = ({
    Label,
    values,
    handleChange,
    touched,
    errors,
    placeholder,
    setFieldValue,
    data,
    setId,
    ind,
    ...props
}: {
    touched?: any;
    data: any[];
    Label?: any;
    values: any;
    handleChange: any;
    errors?: any;
    setFieldValue?: any;
    setId?: any;
    ind?: any
} & TextInputProps) => {
    const _ind = data?.findIndex(obj => obj.id === ind)
    const [visable, setVisable] = React.useState<boolean>(false)
    const [selcted, setSelectedIndex] = React.useState<number>()
    React.useEffect(() => {
        setSelectedIndex(_ind)
    }, [data])

    React.useEffect(() => {
        ind == null && setFieldValue(Label, null)
    }, [ind])
    return (
        <>
            <TouchableOpacity activeOpacity={.8} onPress={() => setVisable(true)} style={[styles.InputStyle, { marginBottom: (errors[Label] && touched[Label]) ? 5 : 15, borderColor: (errors[Label] && touched[Label]) ? Colors.error : Colors.border, backgroundColor: (errors[Label] && touched[Label]) ? Colors.tommeto : Colors.white }]} >
                <Text style={[styles.Value, { color: values[Label] ? Colors.black : Colors.dWhite }]}>{values[Label]?.name ? values[Label]?.name : placeholder}</Text>
                <Chevron />
            </TouchableOpacity >
            <ReactNativeModal
                isVisible={visable}
                onBackdropPress={() => { setVisable(false); }}
                onBackButtonPress={() => { setVisable(false); }}
                style={styles.ReactNativeModal}
            >
                <View style={styles.ModalContainer}>
                    <FlatList
                        showsVerticalScrollIndicator={false}
                        ItemSeparatorComponent={() => <View style={styles.Separator} />}
                        data={data}
                        renderItem={({ item, index }) => (
                            <TouchableOpacity onPress={() => {
                                setSelectedIndex(index);
                                setVisable(false)
                                setFieldValue(Label, item)
                                setId(item?.id)
                            }} activeOpacity={.8}
                                style={styles.DataContainer}>
                                <View style={styles.Circle}>{index == selcted && <View style={styles.SmallCircle} />}</View>
                                <Text style={styles.ModalText}>{item?.name}</Text>
                            </TouchableOpacity>
                        )}
                    />
                </View>
            </ReactNativeModal>
            {
                (errors[Label] && touched[Label]) && (
                    <Text style={[styles.error]}>{errors[Label]}</Text>
                )
            }
        </>

    )
}

export default DropDown