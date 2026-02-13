import { createSlice } from "@reduxjs/toolkit";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { EntityKeys } from "src/redux/keys";
import { RootState } from "../store";
import { initialState } from "./types";
import thunks from "./thunks";



const slice = createSlice({
    name: EntityKeys.AUTH,
    initialState: initialState,
    reducers: {
        logout: () => initialState,
        chnageIsAuth: (state, action) => { state.isAuth = action.payload },
        chnageSignedUp: (state, action) => { state.SignedUp = action.payload },
        chnageForget: (state, action) => { state.Forget = action.payload },
        chnageVerified: (state, action) => { state.Verified = action.payload },
        chnageChanged: (state, action) => { state.Changed = action.payload },
        chnageDoneOTP: (state, action) => { state.DoneOTP = action.payload },
        chnageEdited: (state, action) => { state.Edited = action.payload },
        chnageRegisterSocial: (state, action) => { state.RegisterSocial = action.payload },
        changeAuthMessage: (state) => { state.Message = '' },
        changeAuthHasError: (state) => { state.hasError = false },
    },
    extraReducers(builder) {
        //doSocialLogin
        builder.addCase(thunks.doSocialLogin.fulfilled, (state, action) => {
            if (action.payload.data?.register == 1) {
                state.RegisterSocial = true
            } else {
                state.isAuth = true
                AsyncStorage.setItem('USER_TOKEN', action.payload.data?.token)
                state.currentUser = action.payload?.data
            }
        });
        builder.addCase(thunks.doSocialLogin.rejected, (state, action: any) => {
            if (action.payload.data.message == "Validation error.") {
                state.Message = action.payload.data.error
                state.hasError = true
            } else {
                state.Message = action.payload.data.message
                state.hasError = true
            }
        });

        //doSocialRegister
        builder.addCase(thunks.doSocialRegister.fulfilled, (state, action) => {
            if (action.payload.data?.created_at) {
                state.isAuth = true
                AsyncStorage.setItem('USER_TOKEN', action.payload.data?.token)
                state.currentUser = action.payload?.data
            } else {
                state.Forget = true
            }

        });
        builder.addCase(thunks.doSocialRegister.rejected, (state, action: any) => {
            if (action.payload.data.message == "Validation error.") {
                state.Message = action.payload.data.error
                state.hasError = true
            } else {
                state.Message = action.payload.data.message
                state.hasError = true
            }
        });

        //doSignIn
        builder.addCase(thunks.doSignIn.fulfilled, (state, action) => {
            state.isAuth = true
            AsyncStorage.setItem('USER_TOKEN', action.payload.data?.token)
            state.currentUser = action.payload?.data
        });
        builder.addCase(thunks.doSignIn.rejected, (state, action: any) => {
            if (action.payload.data.message == "Validation error.") {
                state.Message = action.payload.data.error
                state.hasError = true
            } else {
                state.Message = action.payload.data.message
                state.hasError = true
            }
        });

        //doSignUp
        builder.addCase(thunks.doSignUp.fulfilled, (state, action) => {
            state.SignedUp = true
            state.Message = action.payload.message
            state.hasError = false
        });
        builder.addCase(thunks.doSignUp.rejected, (state, action: any) => {
            if (action.payload.data.message == "Validation error.") {
                state.Message = action.payload.data.error
                state.hasError = true
            } else {
                state.Message = action.payload.data.message
                state.hasError = true
            }
        });

        //doForgetPassword
        builder.addCase(thunks.doForgetPassword.fulfilled, (state, action) => {
            state.Forget = true
            state.Message = action.payload.message
            state.hasError = false
        });
        builder.addCase(thunks.doForgetPassword.rejected, (state, action: any) => {
            if (action.payload.data.message == "Validation error.") {
                state.Message = action.payload.data.error
                state.hasError = true
            } else {
                state.Message = action.payload.data.message
                state.hasError = true
            }
        });

        //doVerifyOTP
        builder.addCase(thunks.doVerifyOTP.fulfilled, (state, action) => {
            if (action.payload?.data != undefined || action.payload?.data != null) {
                state.DoneOTP = true;
                AsyncStorage.setItem('USER_TOKEN', action.payload.data?.token)
                state.currentUser = action.payload?.data
            } else {
                state.Verified = true
                state.Message = action.payload.message
                state.hasError = false
            }
        });
        builder.addCase(thunks.doVerifyOTP.rejected, (state, action: any) => {
            if (action.payload.data.message == "Validation error.") {
                state.Message = action.payload.data.error
                state.hasError = true
            } else {
                state.Message = action.payload.data.message
                state.hasError = true
            }
        });

        //doConfirmPassword
        builder.addCase(thunks.doConfirmPassword.fulfilled, (state, action) => {
            state.Changed = true
        });
        builder.addCase(thunks.doConfirmPassword.rejected, (state, action: any) => {
            if (action.payload.data.message == "Validation error.") {
                state.Message = action.payload.data.error
                state.hasError = true
            } else {
                state.Message = action.payload.data.message
                state.hasError = true
            }
        });

        //doGetMyProfile
        builder.addCase(thunks.doGetMyProfile.fulfilled, (state, action) => {
            AsyncStorage.setItem('USER_TOKEN', action.payload.data?.token)
            state.currentUser = action.payload?.data
        });
        builder.addCase(thunks.doGetMyProfile.rejected, (state, action) => {
            if (action?.payload?.status == 444) {
                state.Message = action.payload.data.message
                state.hasError = true
                AsyncStorage.setItem('USER_TOKEN', '')
                state.isAuth = false
                state.currentUser = {
                    id: 0,
                    code: '',
                    image: '',
                    mobile: '',
                    mobile_verified: 0,
                    name: '',
                    points: 0,
                    status: 0,
                    token: ''
                }
            }
            if (action?.payload?.status == 401) {
                state.Message = action.payload.data.message
                state.hasError = true

                AsyncStorage.setItem('USER_TOKEN', '')
                state.isAuth = false
                state.currentUser = {
                    id: 0,
                    code: '',
                    image: '',
                    mobile: '',
                    mobile_verified: 0,
                    name: '',
                    points: 0,
                    status: 0,
                    token: ''
                }
            }
        });

        //doEditProfile
        builder.addCase(thunks.doEditProfile.fulfilled, (state, action) => {
            state.Edited = true
            state.Message = action.payload.message
            state.hasError = false
        });

        //doEditPassword
        builder.addCase(thunks.doEditPassword.fulfilled, (state, action) => {
            state.Edited = true
            state.Message = action.payload.message
            state.hasError = false
        });
        builder.addCase(thunks.doEditPassword.rejected, (state, action: any) => {
            if (action.payload.data.message == "Validation error.") {
                state.Message = action.payload.data.error
                state.hasError = true
            } else {
                state.Message = action.payload.data.message
                state.hasError = true
            }
        });
    },
})
export const selectUserData = (state: RootState) => state.auth.currentUser
export const selectIsAuth = (state: RootState) => state.auth.isAuth
export const selectSignedUp = (state: RootState) => state.auth.SignedUp
export const selectVerified = (state: RootState) => state.auth.Verified
export const selectForget = (state: RootState) => state.auth.Forget
export const selectChanged = (state: RootState) => state.auth.Changed
export const selectDoneOTP = (state: RootState) => state.auth.DoneOTP
export const selectEdited = (state: RootState) => state.auth.Edited
export const selectRegisterSocial = (state: RootState) => state.auth.RegisterSocial
export const selectAuthMessage = (state: RootState) => state.auth.Message
export const selectAuthHasError = (state: RootState) => state.auth.hasError

const AuthSlice = {
    thunks,
    slice,
    logout: slice.actions.logout,
    chnageIsAuth: slice.actions.chnageIsAuth,
    chnageSignedUp: slice.actions.chnageSignedUp,
    chnageForget: slice.actions.chnageForget,
    chnageVerified: slice.actions.chnageVerified,
    chnageChanged: slice.actions.chnageChanged,
    chnageDoneOTP: slice.actions.chnageDoneOTP,
    chnageEdited: slice.actions.chnageEdited,
    chnageRegisterSocial: slice.actions.chnageRegisterSocial,
    changeAuthMessage: slice.actions.changeAuthMessage,
    changeAuthHasError: slice.actions.changeAuthHasError
}
export default AuthSlice