
import { combineReducers } from "@reduxjs/toolkit";
import loadingSlice from "./_loading";
import AuthSlice from "./auth";
import App from "./app";
import General from "./general";
import Reels from "./Reels";

const combineReducer = combineReducers({
    _loading: loadingSlice.reducer,
    [AuthSlice.slice.name]: AuthSlice.slice.reducer,
    [General.slice.name]: General.slice.reducer,
    [App.slice.name]: App.slice.reducer,
    [Reels.slice.name]: Reels.slice.reducer,
})

export default combineReducer