interface userState {
    RegisterSocial: boolean;
    DoneOTP: boolean;
    isAuth: boolean;
    SignedUp: boolean;
    Forget: boolean;
    Verified: boolean;
    Changed: boolean;
    Edited: boolean;
    Message: string;
    hasError: boolean
    currentUser?: {
        id: number
        code: string,
        image: string,
        mobile: string,
        mobile_verified: number,
        name: string,
        points: number,
        status: number,
        token: string
        main_address:any
    }
}

export const initialState: userState = {
    RegisterSocial: false,
    DoneOTP: false,
    isAuth: false,
    SignedUp: false,
    Forget: false,
    Verified: false,
    Changed: false,
    Edited: false,
    Message: '',
    hasError: false,
    currentUser: {
        id: 0,
        code: '',
        image: '',
        mobile: '',
        mobile_verified: 0,
        name: '',
        points: 0,
        status: 0,
        token: '',
        main_address:{}
    }
}