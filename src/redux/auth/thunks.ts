import { createAsyncThunk } from "@reduxjs/toolkit";
import AuthAPI from "./api";


const doSignIn: any = createAsyncThunk<any, any, any>(
    'auth/login',
    async (data: any, thunkApi: any) => {
        try {
            const response = await AuthAPI.login(data);
            if (
                response.status == 400 ||
                response.status == 401 ||
                response.status == 403 ||
                response.status == 404 ||
                response.status == 422 ||
                response.status == 444 ||
                response.status == 500 ||
                response.status == 503 
            ) {
                throw response;
            }
            return response.data
        } catch (error) {
            return thunkApi.rejectWithValue(error)
        }
    }
)

const doSignUp: any = createAsyncThunk<any, any, any>(
    'auth/signUp',
    async (data: any, thunkApi: any) => {
        try {
            const response = await AuthAPI.register(data);
            if (
                response.status == 400 ||
                response.status == 401 ||
                response.status == 403 ||
                response.status == 404 ||
                response.status == 422 ||
                response.status == 444 ||
                response.status == 500 ||
                response.status == 503 
            ) {
                throw response;
            }
            return response.data
        } catch (error) {
            return thunkApi.rejectWithValue(error)
        }
    }
)

const doForgetPassword: any = createAsyncThunk<any, any, any>(
    'auth/forgetPassword',
    async (data: any, thunkApi: any) => {
        try {
            const response = await AuthAPI.forgetPassword(data);
            if (
                response.status == 400 ||
                response.status == 401 ||
                response.status == 403 ||
                response.status == 404 ||
                response.status == 422 ||
                response.status == 444 ||
                response.status == 500 ||
                response.status == 503 
            ) {
                throw response;
            }
            return response.data
        } catch (error) {
            return thunkApi.rejectWithValue(error)
        }
    }
)

const doVerifyOTP: any = createAsyncThunk<any, any, any>(
    'auth/verifyOTP',
    async (data: any, thunkApi: any) => {
        try {
            const response = await AuthAPI.verifyOTP(data);
            // alert(JSON.stringify(response.data))
            if (
                response.status == 400 ||
                response.status == 401 ||
                response.status == 403 ||
                response.status == 404 ||
                response.status == 422 ||
                response.status == 444 ||
                response.status == 500 ||
                response.status == 503 
            ) {
                throw response;
            }
            return response.data
        } catch (error) {
            return thunkApi.rejectWithValue(error)
        }
    }
)

const doConfirmPassword: any = createAsyncThunk<any, any, any>(
    'auth/change',
    async (data: any, thunkApi: any) => {
        try {
            const response = await AuthAPI.confirmPassword(data);
            if (
                response.status == 400 ||
                response.status == 401 ||
                response.status == 403 ||
                response.status == 404 ||
                response.status == 422 ||
                response.status == 444 ||
                response.status == 500 ||
                response.status == 503 
            ) {
                throw response;
            }
            return response.data
        } catch (error) {
            return thunkApi.rejectWithValue(error)
        }
    }
)

const doGetMyProfile: any = createAsyncThunk<any, any, any>(
    'auth/getMyProfile',
    async (_, thunkApi: any) => {
        try {
            const response = await AuthAPI.getProfile();
            // alert(JSON.stringify(response.data))
            if (
                response.status == 400 ||
                response.status == 401 ||
                response.status == 403 ||
                response.status == 404 ||
                response.status == 422 ||
                response.status == 444 ||
                response.status == 500 ||
                response.status == 503 
            ) {
                throw response;
            }
            return response.data
        } catch (error) {
            return thunkApi.rejectWithValue(error)
        }
    }
)

const doEditProfile: any = createAsyncThunk<any, any, any>(
    'auth/editProfile',
    async (data: any, thunkApi: any) => {
        try {
            const response = await AuthAPI.editProfile(data);
            // alert(JSON.stringify(response.data))
            if (
                response.status == 400 ||
                response.status == 401 ||
                response.status == 403 ||
                response.status == 404 ||
                response.status == 422 ||
                response.status == 444 ||
                response.status == 500 ||
                response.status == 503 
            ) {
                throw response;
            }
            return response.data
        } catch (error) {
            return thunkApi.rejectWithValue(error)
        }
    }
)

const doEditPassword: any = createAsyncThunk<any, any, any>(
    'auth/editPassword',
    async (data: any, thunkApi: any) => {
        try {
            const response = await AuthAPI.editPassword(data);
            // alert(JSON.stringify(response.data))
            if (
                response.status == 400 ||
                response.status == 401 ||
                response.status == 403 ||
                response.status == 404 ||
                response.status == 422 ||
                response.status == 444 ||
                response.status == 500 ||
                response.status == 503 
            ) {
                throw response;
            }
            return response.data
        } catch (error) {
            return thunkApi.rejectWithValue(error)
        }
    }
)

const doDeleteAccount: any = createAsyncThunk<any, any, any>(
    'auth/deleteAccount',
    async (_: any, thunkApi: any) => {
        try {
            const response = await AuthAPI.deleteAccount();
            // alert(JSON.stringify(response.data))
            if (
                response.status == 400 ||
                response.status == 401 ||
                response.status == 403 ||
                response.status == 404 ||
                response.status == 422 ||
                response.status == 444 ||
                response.status == 500 ||
                response.status == 503 
            ) {
                throw response;
            }
            return response.data
        } catch (error) {
            return thunkApi.rejectWithValue(error)
        }
    }
)

const doSocialLogin: any = createAsyncThunk<any, any, any>(
    'auth/socialLogin',
    async (data: any, thunkApi: any) => {
        try {
            const response = await AuthAPI.socialLogin(data);
            // alert(JSON.stringify(response.data))
            if (
                response.status == 400 ||
                response.status == 401 ||
                response.status == 403 ||
                response.status == 404 ||
                response.status == 422 ||
                response.status == 444 ||
                response.status == 500 ||
                response.status == 503 
            ) {
                throw response;
            }
            return response.data
        } catch (error) {
            return thunkApi.rejectWithValue(error)
        }
    }
)

const doSocialRegister: any = createAsyncThunk<any, any, any>(
    'auth/socialRegister',
    async (data: any, thunkApi: any) => {
        try {
            const response = await AuthAPI.socialRegister(data);
            // alert(JSON.stringify(response.data))
            if (
                response.status == 400 ||
                response.status == 401 ||
                response.status == 403 ||
                response.status == 404 ||
                response.status == 422 ||
                response.status == 444 ||
                response.status == 500 ||
                response.status == 503 
            ) {
                throw response;
            }
            return response.data
        } catch (error) {
            return thunkApi.rejectWithValue(error)
        }
    }
)

const AuthThunks = {
    doSignUp,
    doSignIn,
    doForgetPassword,
    doVerifyOTP,
    doConfirmPassword,
    doGetMyProfile,
    doEditProfile,
    doEditPassword,
    doDeleteAccount,
    doSocialLogin,
    doSocialRegister
};

export default AuthThunks;

