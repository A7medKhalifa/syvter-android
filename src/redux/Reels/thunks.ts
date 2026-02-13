import { createAsyncThunk } from "@reduxjs/toolkit";
import AuthAPI from "./api";

const doGetReels: any = createAsyncThunk<any, any, any>(
    'reels/reels',
    async (id, thunkApi: any) => {
        try {
            const response = await AuthAPI.reels(id);
            console.error(response?.data);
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

const doLikeReel: any = createAsyncThunk<any, any, any>(
    'reels/likeReel',
    async (id, thunkApi: any) => {
        try {
            const response = await AuthAPI.likeReel(id);
            // console.error(response?.data);
            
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

const doUnLikeReel: any = createAsyncThunk<any, any, any>(
    'reels/unLikeReel',
    async (id, thunkApi: any) => {
        try {
            const response = await AuthAPI.unlikeReel(id);
            // console.error(response?.data);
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

const doGetComments: any = createAsyncThunk<any, any, any>(
    'reels/comments',
    async (id, thunkApi: any) => {
        try {
            const response = await AuthAPI.comments(id);
            // console.error(response?.data);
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

const doLikeComment: any = createAsyncThunk<any, any, any>(
    'reels/likeComment',
    async (id, thunkApi: any) => {
        try {
            const response = await AuthAPI.likeComment(id);
            // console.error(response?.data);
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

const doUnLikeComment: any = createAsyncThunk<any, any, any>(
    'reels/dislikeComment',
    async (id, thunkApi: any) => {
        try {
            const response = await AuthAPI.dislikeComment(id);
            // console.error(response?.data);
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

const doRemoveLikeCommentt: any = createAsyncThunk<any, any, any>(
    'reels/removelikeComment',
    async (id, thunkApi: any) => {
        try {
            const response = await AuthAPI.removelikeComment(id);
            // console.error(response?.data);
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

const doAddComment: any = createAsyncThunk<any, any, any>(
    'reels/AddComment',
    async (data, thunkApi: any) => {
        try {
            const response = await AuthAPI.AddComment(data);
            // console.error(response?.data);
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

const doShareReel: any = createAsyncThunk<any, any, any>(
    'reels/share',
    async (data, thunkApi: any) => {
        try {
            const response = await AuthAPI.share(data);
            // alert(JSON.stringify(response?.data));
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

const doGetReelsNumbers: any = createAsyncThunk<any, any, any>(
    'reels/reelsNumbers',
    async (id, thunkApi: any) => {
        try {
            const response = await AuthAPI.reelsNumbers(id);
            // alert(JSON.stringify(response?.data));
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



const ReelsThunks = {
    doGetReels,
    doLikeReel,
    doUnLikeReel,
    doGetComments,
    doLikeComment,
    doUnLikeComment,
    doRemoveLikeCommentt,
    doAddComment,
    doShareReel,
    doGetReelsNumbers
};

export default ReelsThunks;

