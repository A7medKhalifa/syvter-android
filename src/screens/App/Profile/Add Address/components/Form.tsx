import { Text, TextInput, View } from 'react-native'
import React from 'react'
import { Formik } from 'formik'
import { AddAdressSchema } from 'src/Formik/schema'
import CustomInput from 'components/CustomInput'
import Button from 'components/Button'
import DropDown from 'components/DropDown'
import { styles } from '../styles'
import { Colors } from 'theme/colors'
import { useAppDispatch, useAppSelector } from 'store/store'
import { selectAreas, selectCities, selectCountries } from 'store/general'
import GeneralThunks from 'store/general/thunks'
import AppThunks from 'store/app/thunks'
import { selectDone } from 'store/app'
import { useNavigation } from '@react-navigation/native'
import AuthThunks from 'store/auth/thunks'
import { AddLocation } from 'assets/svgs'

const Form = ({ data }: { data?: any }) => {
    const navigation = useNavigation()
    const dispatch = useAppDispatch()
    const [load, setLoad] = React.useState(false)
    const Countries = useAppSelector(selectCountries)
    const Cities = useAppSelector(selectCities)
    const Areas = useAppSelector(selectAreas)
    const Changed = useAppSelector(selectDone)
    const [countryId, setCountryId] = React.useState<any>(data?.country?.id)
    const [cityId, setCityId] = React.useState<any>(data?.city?.id)
    const [areaId, setAreaId] = React.useState<any>(data?.area?.id)

    React.useEffect(() => {
        countryId != undefined && dispatch(GeneralThunks.doGetCities(countryId))
    }, [countryId])

    React.useEffect(() => {
        countryId != data?.country?.id && setCityId(null)
    }, [countryId])

    React.useEffect(() => {
        cityId != undefined && dispatch(GeneralThunks.doGetAreas(cityId))
    }, [cityId])

    React.useEffect(() => {
        cityId != data?.city?.id && setAreaId(null)
    }, [cityId])

    React.useEffect(() => {
        Changed && (
            dispatch(AuthThunks.doGetMyProfile()),
            navigation.goBack()
        )
    }, [Changed])
    return (
        <Formik
            initialValues={{
                name: data?.label == '' ? '' : data?.label,
                details: data?.details == '' ? '' : data?.details,
                Country: data?.country == '' ? '' : data?.country,
                City: data?.city == '' ? '' : data?.city,
                Govern: data?.area == '' ? '' : data?.area,
            }}
            validationSchema={AddAdressSchema}
            onSubmit={values => {
                setLoad(true)
                const formdata = new FormData()

                data != null && formdata.append('_method', 'PATCH')
                data != null && formdata.append('main', 0)
                formdata.append('label', values.name)
                formdata.append('country_id', values.Country?.id)
                formdata.append('city_id', values.City?.id)
                formdata.append('area_id', values.Govern?.id)
                formdata.append('details', values.details)
                formdata.append('map_pin', "29.32423435,30.233245325")

                data == null
                    ?
                    dispatch(AppThunks.doAddAddress(formdata)).then(() => setLoad(false))
                    :
                    dispatch(AppThunks.doUpdateAddresses({ id: data?.id, data: formdata })).then(() => setLoad(false))
            }}>
            {(props: any) => (
                <>
                    <View>
                        <CustomInput
                            {...props}
                            Label={'name'}
                            rightIcon={<AddLocation />}
                            placeholder={'اسم العنوان “ المنزل “ المكتب ..'}
                            maxLength={15}
                        />
                        <DropDown
                            {...props}
                            data={Countries}
                            Label={'Country'}
                            placeholder={'الدوله'}
                            setId={setCountryId}
                            ind={countryId}
                        />
                        <DropDown
                            {...props}
                            data={Cities}
                            Label={'City'}
                            placeholder={'المدينة'}
                            setId={setCityId}
                            ind={cityId}
                        />
                        <DropDown
                            {...props}
                            data={Areas}
                            Label={'Govern'}
                            placeholder={'المنطقة'}
                            setId={setAreaId}
                            ind={areaId}
                        />
                        <TextInput
                            style={[styles.input, { borderColor: (props.errors.details && props?.touched.details) ? Colors.error : Colors.border, backgroundColor: (props.errors.details && props?.touched.details) ? Colors.tommeto : Colors.white }]}
                            placeholder='تفاصيل العنوان'
                            value={props.values.details}
                            onChangeText={text => props.setFieldValue('details', text)}
                            multiline={true}
                            underlineColorAndroid='transparent'
                        />
                        {
                            (props.errors.details && props?.touched.details) && (
                                <Text style={[styles.error]}>{props.errors.details}</Text>
                            )
                        }
                        <Button
                            load={load}
                            Title={data == null ? 'اضافة عنوان جديد' : 'تعديل العنوان'}
                            onPress={() => props.handleSubmit()}
                            style={{
                                marginTop: 10
                            }}
                        />
                    </View>
                </>
            )}
        </Formik>
    )
}

export default Form