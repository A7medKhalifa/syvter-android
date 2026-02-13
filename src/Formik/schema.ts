import { t } from 'i18next';
import * as Yup from 'yup';

const phoneRegExp = (/^(009665|9665|\+9665|05|5)(5|0|3|6|4|9|1|8|7)([0-9]{7})$/)
const EmailReg =
    /^(([^<>()[\]\\.,;:\s@"]+(\.[^<>()[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;

export const LoginSchema = Yup.object().shape({
    mobile: Yup.string().required('فين الرقم ياباشا!!!').min(2, t('اكتب رقمك صح ياباشا عيب كدا ..')),
    password: Yup.string().required('فين كلمه السر ياباشا!!!').min(8, 'كلمة السر صغيره ياحبيب اخوك! '),
})

export const RegistSchema = Yup.object().shape({
    name: Yup.string().trim().required('فين اسمك ياباشا!!!'),
    mobile: Yup.string().required('فين الرقم ياباشا!!!').min(2, 'اكتب رقمك صح ياباشا عيب كدا ..'),
    password: Yup.string().required('فين كلمه السر ياباشا!!!').min(8, 'كلمة السر صغيره ياحبيب اخوك! '),
    confirmPassword: Yup.string().required('فين كلمه السر ياباشا!!!').oneOf([Yup.ref('password'), null], 'كلمتين السر مش شبه بعض يباشا'),
})


export const ForgetSchema = Yup.object().shape({
    mobile: Yup.string().required('فين الرقم ياباشا!!!').min(2, t('اكتب رقمك صح ياباشا عيب كدا ..')),
})

export const SocialSchema = Yup.object().shape({
    name: Yup.string().trim().required('فين اسمك ياباشا!!!'),
    mobile: Yup.string().required('فين الرقم ياباشا!!!').min(2, t('اكتب رقمك صح ياباشا عيب كدا ..')),
})

export const NewPasswordSchema = Yup.object().shape({
    password: Yup.string().required('فين كلمه السر ياباشا!!!').min(8, 'كلمة السر صغيره ياحبيب اخوك! '),
    confirmPassword: Yup.string().required('فين كلمه السر ياباشا!!!').oneOf([Yup.ref('password'), null], 'كلمتين السر مش شبه بعض يباشا'),
})

export const EditProfileSchema = Yup.object().shape({
    name: Yup.string().trim().required('فين اسمك ياباشا!!!'),
})

export const EditPasswordSchema = Yup.object().shape({
    oldPassword: Yup.string().required('فين كلمه السر القديمة ياباشا!!!'),
    password: Yup.string().required('فين كلمه السر الجديدة ياباشا!!!').min(8, 'كلمة السر صغيره ياحبيب اخوك! '),
    confirmPassword: Yup.string().required('فين تأكيد كلمه السر الجديدة ياباشا!!!').oneOf([Yup.ref('password'), null], 'كلمتين السر مش شبه بعض يباشا'),
})

export const AddAdressSchema = Yup.object().shape({
    name: Yup.string().trim().required('فين اسم العنوان ياباشا!!!'),
    Country: Yup.object().required('فين الدولة ياباشا!!!'),
    Govern: Yup.object().required('فين المحافظة ياباشا!!!'),
    City: Yup.object().required('فين المدينة ياباشا!!!'),
    details: Yup.string().required('فين التفاصيل ياباشا!!!'),
})

export const AddFriendAdressSchema = Yup.object().shape({
    name: Yup.string().trim().required('فين اسمك ياباشا!!!'),
    label: Yup.string().trim().required('فين اسم العنوان ياباشا!!!'),
    // email: Yup.string().email('الايميل غلط ياباشا!!!').trim().min(8, 'الايميل غلط ياباشا!!!').required('فين الايميل ياباشا!!!').matches(EmailReg, 'الايميل غلط ياباشا!!!'),
    mobile: Yup.string().required('فين الرقم ياباشا!!!').min(2, 'اكتب رقمك صح ياباشا عيب كدا ..'),
    country: Yup.object().required('فين الدولة ياباشا!!!'),
    area: Yup.object().required('فين المحافظة ياباشا!!!'),
    city: Yup.object().required('فين المدينة ياباشا!!!'),
    description: Yup.string().required('فين الرسالة ياباشا!!!'),
})