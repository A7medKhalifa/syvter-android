import { createSlice } from "@reduxjs/toolkit";
import { EntityKeys } from "src/redux/keys";
import { RootState } from "../store";
import { initialState } from "./types";
import thunks from "./thunks";
import { Platform } from "react-native";

const slice = createSlice({
    name: EntityKeys.REELS,
    initialState: initialState,
    reducers: {
        logout: () => initialState,
        changeReels: (state, action) => { state.Reels = action.payload },
        chnagePage: (state, action) => { state.Page = action.payload },
        chnageCoumentsPage: (state, action) => { state.CoumentsPage = action.payload },
        chnageReelComments: (state, action) => { state.ReelComments = action.payload },
        chnageReelsNumbers: (state) => {
            state.ReelsNumbers = {
                comments_count: 0,
                likes_count: 0,
                shares_count: 0,
                liked: false,
                shared: false,
            }
        },
        chnageReelsMessage: (state) => { state.Message = '' },
        chnageReelsHasError: (state) => { state.hasError = false },
        changeReelLiked: (state, action) => {
            const { index, liked } = action.payload;
            const updatedReels = [...state.Reels];
            updatedReels[index] = { ...updatedReels[index], liked: liked };
            state.Reels = updatedReels
            console.error('liked', liked);
        },
        changeReelSharesCount: (state, action) => {
            const { index, shares_count } = action.payload;
            const updatedReels = [...state.Reels];
            updatedReels[index] = { ...updatedReels[index], shares_count: shares_count };
            state.Reels = updatedReels
            console.error('shares_count', shares_count);
        },
        changeReelCommentsCount: (state, action) => {
            const { index, comments_count } = action.payload;
            const updatedReels = [...state.Reels];
            updatedReels[index] = { ...updatedReels[index], comments_count: comments_count };
            state.Reels = updatedReels
            console.error('comments_count', comments_count);
        },
        changeReelLikesCount: (state, action) => {
            const { index, likes_count } = action.payload;
            const updatedReels = [...state.Reels];
            updatedReels[index] = { ...updatedReels[index], likes_count: likes_count };
            state.Reels = updatedReels
            console.error('likes_count', likes_count);
        },
    },
    extraReducers(builder) {
        //doGetReels 
        builder.addCase(thunks.doGetReels.fulfilled, (state, action) => {
            state.Reels = state.Reels.concat(action.payload?.data?.reels)
            state.Page = action.payload.data?.total_pages
        });
        builder.addCase(thunks.doGetReels.rejected, (state, action: any) => {
            if (action.payload.data.message == "Validation error.") {
                state.Message = action.payload.data.error
                state.hasError = true
            } else {
                state.Message = action.payload.data.message
                state.hasError = true
            }
        });

        //doGetComments 
        builder.addCase(thunks.doGetComments.fulfilled, (state, action) => {
            state.ReelComments = action.payload?.data?.comments
        });
        builder.addCase(thunks.doGetComments.rejected, (state, action: any) => {
            if (action.payload.data.message == "Validation error.") {
                state.Message = action.payload.data.error
                state.hasError = true
            } else {
                state.Message = action.payload.data.message
                state.hasError = true
            }
        });

        //doAddComment 
        builder.addCase(thunks.doAddComment.fulfilled, (state, action) => {
            state.Message = action.payload.message
            state.hasError = false
        });
        builder.addCase(thunks.doAddComment.rejected, (state, action: any) => {
            if (action.payload.data.message == "Validation error.") {
                state.Message = action.payload.data.error
                state.hasError = true
            } else {
                state.Message = action.payload.data.message
                state.hasError = true
            }
        });

        //doGetReelsNumbers 
        builder.addCase(thunks.doGetReelsNumbers.fulfilled, (state, action) => {
            state.ReelsNumbers = action.payload?.data
        });
        builder.addCase(thunks.doGetReelsNumbers.rejected, (state, action: any) => {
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

export const selectReels = (state: RootState) => state.reels.Reels
export const selectPage = (state: RootState) => state.reels.Page
export const selectReelsNumbers = (state: RootState) => state.reels.ReelsNumbers
export const selectReelDetails = (state: RootState) => state.reels.ReelComments
export const selectReelCoumentsPage = (state: RootState) => state.reels.CoumentsPage
export const selectReelsMessage = (state: RootState) => state.reels.Message
export const selectReelsHasError = (state: RootState) => state.reels.hasError

const ReelsSlice = {
    thunks,
    slice,
    logout: slice.actions.logout,
    changeReels: slice.actions.changeReels,
    chnagePage: slice.actions.chnagePage,
    chnageReelComments: slice.actions.chnageReelComments,
    chnageReelsNumbers: slice.actions.chnageReelsNumbers,
    chnageCoumentsPage: slice.actions.chnageCoumentsPage,
    chnageReelsMessage: slice.actions.chnageReelsMessage,
    chnageReelsHasError: slice.actions.chnageReelsHasError,
    changeReelLiked: slice.actions.changeReelLiked,
    changeReelSharesCount: slice.actions.changeReelSharesCount,
    changeReelCommentsCount: slice.actions.changeReelCommentsCount,
    changeReelLikesCount: slice.actions.changeReelLikesCount,
}
export default ReelsSlice