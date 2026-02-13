import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import SignInScreen from 'screens/Auth/Login';
import SignUpScreen from 'screens/Auth/Registration';
import ForgetPasswordScreen from 'screens/Auth/ForgetPassword';
import OTPScreen from 'screens/Auth/OTP';
import ResetPasswordScreen from 'screens/Auth/ResetPassword';
import { CompleteSocialScreen } from 'screens/Auth';


export type AuthStack = {
    Login: undefined;
    Regist: undefined;
    ForgetPassword: undefined;
    OTP: undefined;
    ResetPassword: undefined;
    CompleteSocial: undefined;
};

const AuthStack = createNativeStackNavigator<AuthStack>();

const AuthStackScreens = () => {
    return (
        <AuthStack.Navigator
            screenOptions={{ headerShown: false }
            }
            initialRouteName="Login"
        >
            <AuthStack.Screen name="Login" component={SignInScreen} />
            <AuthStack.Screen name="Regist" component={SignUpScreen} />
            <AuthStack.Screen name="ForgetPassword" component={ForgetPasswordScreen} />
            <AuthStack.Screen name="OTP" component={OTPScreen} />
            <AuthStack.Screen name="ResetPassword" component={ResetPasswordScreen} />
            <AuthStack.Screen name="CompleteSocial" component={CompleteSocialScreen} />
        </AuthStack.Navigator>
    );
};

export default AuthStackScreens;
