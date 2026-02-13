interface userState {
    Countries: any;
    Cities: any;
    Areas: any;
    notifications: any;
    searchResults: any;
    back: boolean;
    ToFriendData: any;
    Page: number;
    Attributes: any;
    GiftWraps: any;
    GiftCards: any;
    FilterValues: any;
    FilterCategories: any;
    SearchTitle: string;
    customBox: any;
    customBoxIDs: any;
    file: any;
    FilterRating: any;
    AllRatings: any;
    Message: string;
    hasError: boolean;
    DoneRate: boolean;
    DoneShare: boolean;
}

export const initialState: userState = {
    Countries: [],
    Cities: [],
    Areas: [],
    notifications: [],
    searchResults: [],
    Attributes: [],
    GiftWraps: [],
    back: false,
    ToFriendData: null,
    Page: 0,
    FilterValues: [],
    FilterCategories: [],
    SearchTitle: '',
    customBox: [],
    customBoxIDs: [],
    GiftCards: [],
    file: null,
    FilterRating: null,
    AllRatings:{},
    Message:'',
    hasError: false,
    DoneRate: false,
    DoneShare: false
}