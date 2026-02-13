import { api } from "../_axios"

const login = (body: any) => api.post('login', body)
const register = (body: any) => api.post('register', body)
const verifyOTP = (body: any) => api.post('verify-code', body)
const resendCode = (body: any) => api.post('resend-code', body)
const forgetPassword = (body: any) => api.post('forget-password', body)
const confirmPassword = (body: any) => api.post('change-password', body)
const editProfile = (body: any) => api.post('profile', body)
const editPassword = (body: any) => api.post('profile-change-password', body)
const getProfile = () => api.get('profile')
const deleteAccount = () => api.delete('delete-account')


const socialLogin = (data: any) => api.post('social-login', data)
const socialRegister = (data: any) => api.post('social-register', data)

const AuthAPI = {
    register,
    login,
    forgetPassword,
    verifyOTP,
    confirmPassword,
    resendCode,
    getProfile,
    editProfile,
    editPassword,
    deleteAccount,
    socialLogin,
    socialRegister
};

export default AuthAPI;
