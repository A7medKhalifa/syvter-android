import { createAsyncThunk } from "@reduxjs/toolkit";
import GeneralAPI from "./api";


const doGetCountries: any = createAsyncThunk<any, any, any>(
    'general/countries',
    async (_: any, thunkApi: any) => {
        try {
            const response = await GeneralAPI.countries();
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

const doGetCities: any = createAsyncThunk<any, any, any>(
    'general/cities',
    async (id: number, thunkApi: any) => {
        try {
            const response = await GeneralAPI.cities(id);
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

const doGetAreas: any = createAsyncThunk<any, any, any>(
    'general/areas',
    async (id: number, thunkApi: any) => {
        try {
            const response = await GeneralAPI.areas(id);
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

const doGetNotifications: any = createAsyncThunk<any, any, any>(
    'general/notifications',
    async (_: any, thunkApi: any) => {
        try {
            const response = await GeneralAPI.notifications();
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

const doSeenNotifications: any = createAsyncThunk<any, any, any>(
    'general/seenNotifications',
    async (_: any, thunkApi: any) => {
        try {
            const response = await GeneralAPI.seenNotifications();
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

const doSearchInBoxes: any = createAsyncThunk<any, any, any>(
    'general/search',
    async (data: any, thunkApi: any) => {
        try {
            const response = await GeneralAPI.search(data);
            // console.error(JSON.stringify(response?.data))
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

const doGetAttributes: any = createAsyncThunk<any, any, any>(
    'general/attributes',
    async (_: any, thunkApi: any) => {
        try {
            const response = await GeneralAPI.attributes();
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

const doGetGiftWraps: any = createAsyncThunk<any, any, any>(
    'general/giftWraps',
    async (_: any, thunkApi: any) => {
        try {
            const response = await GeneralAPI.giftWraps();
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

const doCreateBox: any = createAsyncThunk<any, any, any>(
    'general/customBox',
    async (data: any, thunkApi: any) => {
        try {
            const response = await GeneralAPI.customBox(data);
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

const doGetGiftCards: any = createAsyncThunk<any, any, any>(
    'general/giftCards',
    async (_: any, thunkApi: any) => {
        try {
            const response = await GeneralAPI.giftCards();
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

const doUploadFile: any = createAsyncThunk<any, any, any>(
    'general/uploadFile',
    async (file: any, thunkApi: any) => {
        try {
            const response = await GeneralAPI.uploadFile(file);
            // console.error(response)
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

const doShareApp: any = createAsyncThunk<any, any, any>(
    'general/shareApp',
    async (_, thunkApi: any) => {
        try {
            const response = await GeneralAPI.shareApp();
            // console.error(response?.data)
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

const doRateAppInStore: any = createAsyncThunk<any, any, any>(
    'general/rateStore',
    async (_, thunkApi: any) => {
        try {
            const response = await GeneralAPI.rateStore();
            // console.error(response?.data)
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

const doGetAllRatings: any = createAsyncThunk<any, any, any>(
    'general/AllRatings',
    async (_, thunkApi: any) => {
        try {
            const response = await GeneralAPI.AllRatings();
            // console.error(response?.data)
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

const doDeleteRating: any = createAsyncThunk<any, any, any>(
    'general/deleteRating',
    async (id, thunkApi: any) => {
        try {
            const response = await GeneralAPI.deleteRating(id);
            // console.error(response?.data)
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
const GeneralThunks = {
    doGetCountries,
    doGetCities,
    doGetAreas,

    doGetNotifications,
    doSeenNotifications,

    doSearchInBoxes,
    doGetAttributes,

    doCreateBox,

    doGetGiftWraps,
    doGetGiftCards,

    doUploadFile,

    doShareApp,
    doRateAppInStore,

    doGetAllRatings,
    doDeleteRating
};

export default GeneralThunks;

