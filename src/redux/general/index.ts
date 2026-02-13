import { createSlice } from "@reduxjs/toolkit";
import { EntityKeys } from "src/redux/keys";
import { RootState } from "../store";
import { initialState } from "./types";
import thunks from "./thunks";



const slice = createSlice({
    name: EntityKeys.GENERAL,
    initialState: initialState,
    reducers: {
        logout: () => initialState,
        changeBack: (state, action) => { state.back = action.payload },
        changeToFriendData: (state, action) => { state.ToFriendData = action.payload },
        chnagePage: (state, action) => { state.Page = action.payload },
        changeSearchResults: (state, action) => { state.searchResults = action.payload },
        changeFilterValues: (state, action) => { state.FilterValues = action.payload },
        changeFilterCategories: (state, action) => { state.FilterCategories = action.payload },
        changeFilterRating: (state, action) => { state.FilterRating = action.payload },
        changeSearchTitle: (state, action) => { state.SearchTitle = action.payload },
        changeCustomBoxData: (state, action) => { state.customBox = action.payload },
        changeCustomBoxIDs: (state, action) => { state.customBoxIDs = action.payload },
        changeFile: (state, action) => { state.file = action.payload },
        changeGeneralMessage: (state) => { state.Message = '' },
        changeGeneralHasError: (state) => { state.hasError = false },
        changeDoneShare: (state) => { state.DoneShare = false },
        changeDoneRate: (state) => { state.DoneRate = false },
    },
    extraReducers(builder) {
        //doGetCountries
        builder.addCase(thunks.doGetCountries.fulfilled, (state, action) => {
            state.Countries = action.payload?.data
        });
        builder.addCase(thunks.doGetCountries.rejected, (state, action: any) => {
            if (action.payload.data.message == "Validation error.") {
                state.Message = action.payload.data.error
                state.hasError = true
            } else {
                state.Message = action.payload.data.message
                state.hasError = true
            }
        });

        //doGetCities
        builder.addCase(thunks.doGetCities.fulfilled, (state, action) => {
            state.Cities = action.payload?.data
        });
        builder.addCase(thunks.doGetCities.rejected, (state, action: any) => {
            if (action.payload.data.message == "Validation error.") {
                state.Message = action.payload.data.error
                state.hasError = true
            } else {
                state.Message = action.payload.data.message
                state.hasError = true
            }
        });

        //Areas
        builder.addCase(thunks.doGetAreas.fulfilled, (state, action) => {
            state.Areas = action.payload?.data
        });
        builder.addCase(thunks.doGetAreas.rejected, (state, action: any) => {
            if (action.payload.data.message == "Validation error.") {
                state.Message = action.payload.data.error
                state.hasError = true
            } else {
                state.Message = action.payload.data.message
                state.hasError = true
            }
        });


        //notifications
        builder.addCase(thunks.doGetNotifications.fulfilled, (state, action) => {
            state.notifications = action.payload?.data
        });
        builder.addCase(thunks.doGetNotifications.rejected, (state, action: any) => {
            if (action.payload.data.message == "Validation error.") {
                state.Message = action.payload.data.error
                state.hasError = true
            } else {
                state.Message = action.payload.data.message
                state.hasError = true
            }
        });

        //doSearchInBoxes
        builder.addCase(thunks.doSearchInBoxes.fulfilled, (state, action) => {
            state.searchResults = state.searchResults.concat(action.payload?.data?.products)
            state.Page = action.payload.data?.total_pages
        });
        builder.addCase(thunks.doSearchInBoxes.rejected, (state, action: any) => {
            if (action.payload.data.message == "Validation error.") {
                state.Message = action.payload.data.error
                state.hasError = true
            } else {
                state.Message = action.payload.data.message
                state.hasError = true
            }
        });

        //doGetAttributes 
        builder.addCase(thunks.doGetAttributes.fulfilled, (state, action) => {
            state.Attributes = action.payload
        });
        builder.addCase(thunks.doGetAttributes.rejected, (state, action: any) => {
            if (action.payload.data.message == "Validation error.") {
                state.Message = action.payload.data.error
                state.hasError = true
            } else {
                state.Message = action.payload.data.message
                state.hasError = true
            }
        });


        //doGetGiftWraps 
        builder.addCase(thunks.doGetGiftWraps.fulfilled, (state, action) => {
            state.GiftWraps = action.payload?.data
        });
        builder.addCase(thunks.doGetGiftWraps.rejected, (state, action: any) => {
            if (action.payload.data.message == "Validation error.") {
                state.Message = action.payload.data.error
                state.hasError = true
            } else {
                state.Message = action.payload.data.message
                state.hasError = true
            }
        });


        //doGetGiftCards 
        builder.addCase(thunks.doGetGiftCards.fulfilled, (state, action) => {
            state.GiftCards = action.payload?.data
        });
        builder.addCase(thunks.doGetGiftCards.rejected, (state, action: any) => {
            if (action.payload.data.message == "Validation error.") {
                state.Message = action.payload.data.error
                state.hasError = true
            } else {
                state.Message = action.payload.data.message
                state.hasError = true
            }
        });

        //doUploadFile 
        builder.addCase(thunks.doUploadFile.fulfilled, (state, action) => {
            state.file = action.payload?.data
        });
        builder.addCase(thunks.doUploadFile.rejected, (state, action: any) => {
            if (action.payload.data.message == "Validation error.") {
                state.Message = action.payload.data.error
                state.hasError = true
            } else {
                state.Message = action.payload.data.message
                state.hasError = true
            }
        });

        //doGetAllRatings 
        builder.addCase(thunks.doGetAllRatings.fulfilled, (state, action) => {
            state.AllRatings = action.payload?.data
        });
        builder.addCase(thunks.doGetAllRatings.rejected, (state, action: any) => {
            if (action.payload.data.message == "Validation error.") {
                state.Message = action.payload.data.error
                state.hasError = true
            } else {
                state.Message = action.payload.data.message
                state.hasError = true
            }
        });

        //doRateAppInStore 
        builder.addCase(thunks.doRateAppInStore.fulfilled, (state, action) => {
            if (action.payload != null) {
                state.DoneRate = true
            }
        });

        //doShareApp 
        builder.addCase(thunks.doShareApp.fulfilled, (state, action) => {
            if (action.payload != null) {
                state.DoneShare = true
            }
        });

        //doDeleteRating
        builder.addCase(thunks.doDeleteRating.rejected, (state, action: any) => {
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
export const selectDoneRate = (state: RootState) => state.general.DoneRate
export const selectDoneShare = (state: RootState) => state.general.DoneShare
export const selectAllRatings = (state: RootState) => state.general.AllRatings
export const selectCountries = (state: RootState) => state.general.Countries
export const selectCities = (state: RootState) => state.general.Cities
export const selectAreas = (state: RootState) => state.general.Areas
export const selectNotifications = (state: RootState) => state.general.notifications
export const selectBack = (state: RootState) => state.general.back
export const selectToFriendData = (state: RootState) => state.general.ToFriendData
export const selectPage = (state: RootState) => state.general.Page
export const selectSearchResults = (state: RootState) => state.general.searchResults
export const selectAttributes = (state: RootState) => state.general.Attributes
export const selectFilterValues = (state: RootState) => state.general.FilterValues
export const selectFilterCategories = (state: RootState) => state.general.FilterCategories
export const selectSearchTitle = (state: RootState) => state.general.SearchTitle
export const selectCustomBoxData = (state: RootState) => state.general.customBox
export const selectCustomBoxIds = (state: RootState) => state.general.customBoxIDs
export const selectGiftWraps = (state: RootState) => state.general.GiftWraps
export const selectGiftCards = (state: RootState) => state.general.GiftCards
export const selectFile = (state: RootState) => state.general.file
export const selectFilterRating = (state: RootState) => state.general.FilterRating
export const selectGeneralMessage = (state: RootState) => state.general.Message
export const selectGeneralHasError = (state: RootState) => state.general.hasError

const GeneralSlice = {
    thunks,
    slice,
    logout: slice.actions.logout,
    changeBack: slice.actions.changeBack,
    changeToFriendData: slice.actions.changeToFriendData,
    chnagePage: slice.actions.chnagePage,
    changeSearchResults: slice.actions.changeSearchResults,
    changeFilterValues: slice.actions.changeFilterValues,
    changeSearchTitle: slice.actions.changeSearchTitle,
    changeCustomBoxData: slice.actions.changeCustomBoxData,
    changeCustomBoxIDs: slice.actions.changeCustomBoxIDs,
    changeFile: slice.actions.changeFile,
    changeFilterCategories: slice.actions.changeFilterCategories,
    changeFilterRating: slice.actions.changeFilterRating,
    changeGeneralMessage: slice.actions.changeGeneralMessage,
    changeGeneralHasError: slice.actions.changeGeneralHasError,
    changeDoneShare: slice.actions.changeDoneShare,
    changeDoneRate: slice.actions.changeDoneRate
}
export default GeneralSlice