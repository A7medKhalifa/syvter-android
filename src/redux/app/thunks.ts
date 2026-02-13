import {createAsyncThunk} from '@reduxjs/toolkit';
import AppAPI from './api';

const doGetAllItems: any = createAsyncThunk<any, any, any>(
  'app/items',
  async (search: any, thunkApi: any) => {
    try {
      const response = await AppAPI.items(search);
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
      return response.data;
    } catch (error) {
      return thunkApi.rejectWithValue(error);
    }
  },
);

const doGetFaqs: any = createAsyncThunk<any, any, any>(
  'app/faqs',
  async (search: any, thunkApi: any) => {
    try {
      const response = await AppAPI.faqs(search);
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
      return response.data;
    } catch (error) {
      return thunkApi.rejectWithValue(error);
    }
  },
);

const doGetHomeData: any = createAsyncThunk<any, any, any>(
  'app/homeData',
  async (_: any, thunkApi: any) => {
    try {
      const response = await AppAPI.home();
      console.log(response?.data);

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
      return response.data;
    } catch (error) {
      return thunkApi.rejectWithValue(error);
    }
  },
);

const doGetProductDetails: any = createAsyncThunk<any, any, any>(
  'app/productDetails',
  async (id: number, thunkApi: any) => {
    try {
      const response = await AppAPI.productDetails(id);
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
      return response.data;
    } catch (error) {
      return thunkApi.rejectWithValue(error);
    }
  },
);

const doGetCategories: any = createAsyncThunk<any, any, any>(
  'app/categories',
  async (data: any, thunkApi: any) => {
    try {
      const response = await AppAPI.categories(data);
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
      return response.data;
    } catch (error) {
      return thunkApi.rejectWithValue(error);
    }
  },
);

const doGetCategoriesData: any = createAsyncThunk<any, any, any>(
  'app/categoriesData',
  async (id: number, thunkApi: any) => {
    try {
      const response = await AppAPI.categoriesData(id);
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
      return response.data;
    } catch (error) {
      return thunkApi.rejectWithValue(error);
    }
  },
);

const doGetFavorites: any = createAsyncThunk<any, any, any>(
  'app/favorites',
  async (_: number, thunkApi: any) => {
    try {
      const response = await AppAPI.favorites();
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
      return response.data;
    } catch (error) {
      return thunkApi.rejectWithValue(error);
    }
  },
);

const doAddFavorites: any = createAsyncThunk<any, any, any>(
  'app/addFavorites',
  async (id: number, thunkApi: any) => {
    try {
      const response = await AppAPI.addFavorites(id);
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
      return response.data;
    } catch (error) {
      return thunkApi.rejectWithValue(error);
    }
  },
);

const doRemoveFavorites: any = createAsyncThunk<any, any, any>(
  'app/removeFavorites',
  async (id: number, thunkApi: any) => {
    try {
      const response = await AppAPI.removeFavorites(id);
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
      return response.data;
    } catch (error) {
      return thunkApi.rejectWithValue(error);
    }
  },
);

const doGetRewardCart: any = createAsyncThunk<any, any, any>(
  'app/rewardCart',
  async (_: number, thunkApi: any) => {
    try {
      const response = await AppAPI.rewardCart();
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
      return response.data;
    } catch (error) {
      return thunkApi.rejectWithValue(error);
    }
  },
);

const doAddToRewardCart: any = createAsyncThunk<any, any, any>(
  'app/addToRewardCart',
  async (data: any, thunkApi: any) => {
    try {
      const response = await AppAPI.addToRewardCart(data);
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
      return response.data;
    } catch (error) {
      return thunkApi.rejectWithValue(error);
    }
  },
);

const doUpdateRewardCart: any = createAsyncThunk<any, any, any>(
  'app/updateRewardCart',
  async (data: any, thunkApi: any) => {
    try {
      const response = await AppAPI.updateRewardCart(data);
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
      return response.data;
    } catch (error) {
      return thunkApi.rejectWithValue(error);
    }
  },
);

const doRemoveFromRewardCart: any = createAsyncThunk<any, any, any>(
  'app/removeFromRewardCart',
  async (id: number, thunkApi: any) => {
    try {
      const response = await AppAPI.removeFromRewardCart(id);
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
      return response.data;
    } catch (error) {
      return thunkApi.rejectWithValue(error);
    }
  },
);

const doGetCart: any = createAsyncThunk<any, any, any>(
  'app/cart',
  async (_: number, thunkApi: any) => {
    try {
      const response = await AppAPI.cart();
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
      return response.data;
    } catch (error) {
      return thunkApi.rejectWithValue(error);
    }
  },
);

const doAddToCart: any = createAsyncThunk<any, any, any>(
  'app/addCart',
  async (data: any, thunkApi: any) => {
    try {
      const response = await AppAPI.addToCart(data);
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
      return response.data;
    } catch (error) {
      return thunkApi.rejectWithValue(error);
    }
  },
);

const doUpdateCart: any = createAsyncThunk<any, any, any>(
  'app/updateCart',
  async (data: any, thunkApi: any) => {
    try {
      const response = await AppAPI.updateCart(data);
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
      return response.data;
    } catch (error) {
      return thunkApi.rejectWithValue(error);
    }
  },
);

const doRemoveFromCart: any = createAsyncThunk<any, any, any>(
  'app/removeFromCart',
  async (id: number, thunkApi: any) => {
    try {
      const response = await AppAPI.removeFromCart(id);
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
      return response.data;
    } catch (error) {
      return thunkApi.rejectWithValue(error);
    }
  },
);

const doApplyPromoCode: any = createAsyncThunk<any, any, any>(
  'app/ApplyPromoCode',
  async (data, thunkApi: any) => {
    try {
      const response = await AppAPI.applypromo(data);
      // console.warn(JSON.stringify(response.data))
      if (
        response.status == 401 ||
        response.status == 422 ||
        response.status == 404 ||
        response.status == 444 ||
        response.status == 403 ||
        response.status == 500 ||
        response.status == 503
      ) {
        throw response;
      }
      return response.data;
    } catch (error) {
      return thunkApi.rejectWithValue(error);
    }
  },
);

const doGetAddresses: any = createAsyncThunk<any, any, any>(
  'app/addresses',
  async (_: number, thunkApi: any) => {
    try {
      const response = await AppAPI.addresses();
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
      return response.data;
    } catch (error) {
      return thunkApi.rejectWithValue(error);
    }
  },
);

const doAddAddress: any = createAsyncThunk<any, any, any>(
  'app/addAddress',
  async (data: any, thunkApi: any) => {
    try {
      const response = await AppAPI.addAddress(data);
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
      return response.data;
    } catch (error) {
      return thunkApi.rejectWithValue(error);
    }
  },
);

const doDeleteAddress: any = createAsyncThunk<any, any, any>(
  'app/deleteAddress',
  async (id: number, thunkApi: any) => {
    try {
      const response = await AppAPI.deleteAddress(id);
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
      return response.data;
    } catch (error) {
      return thunkApi.rejectWithValue(error);
    }
  },
);

const doUpdateAddresses: any = createAsyncThunk<any, any, any>(
  'app/update',
  async (data: any, thunkApi: any) => {
    try {
      const response = await AppAPI.updateAddress(data);
      if (
        response.status == 400 ||
        response.status == 401 ||
        response.status == 405 ||
        response.status == 403 ||
        response.status == 404 ||
        response.status == 422 ||
        response.status == 444 ||
        response.status == 500 ||
        response.status == 503
      ) {
        throw response;
      }
      return response.data;
    } catch (error) {
      return thunkApi.rejectWithValue(error);
    }
  },
);

const doAddToOrder: any = createAsyncThunk<any, any, any>(
  'app/addToOrder',
  async (data: any, thunkApi: any) => {
    try {
      const response = await AppAPI.addToOrder(data);
      // console.error(JSON.stringify(response))
      if (
        response.status == 400 ||
        response.status == 401 ||
        response.status == 405 ||
        response.status == 403 ||
        response.status == 404 ||
        response.status == 422 ||
        response.status == 444 ||
        response.status == 500 ||
        response.status == 503
      ) {
        throw response;
      }
      return response.data;
    } catch (error) {
      return thunkApi.rejectWithValue(error);
    }
  },
);

const doGetOrderHistory: any = createAsyncThunk<any, any, any>(
  'app/orders',
  async (data: any, thunkApi: any) => {
    try {
      const response = await AppAPI.orders();
      // console.error(JSON.stringify(data))
      if (
        response.status == 400 ||
        response.status == 401 ||
        response.status == 405 ||
        response.status == 403 ||
        response.status == 404 ||
        response.status == 422 ||
        response.status == 444 ||
        response.status == 500 ||
        response.status == 503
      ) {
        throw response;
      }
      return response.data;
    } catch (error) {
      return thunkApi.rejectWithValue(error);
    }
  },
);

const doGetReturnsBox: any = createAsyncThunk<any, any, any>(
  'app/returnsBox',
  async (data: any, thunkApi: any) => {
    try {
      const response = await AppAPI.returnsBox();
      // console.error(JSON.stringify(data))
      if (
        response.status == 400 ||
        response.status == 401 ||
        response.status == 405 ||
        response.status == 403 ||
        response.status == 404 ||
        response.status == 422 ||
        response.status == 444 ||
        response.status == 500 ||
        response.status == 503
      ) {
        throw response;
      }
      return response.data;
    } catch (error) {
      return thunkApi.rejectWithValue(error);
    }
  },
);

const doGetSingleOrderHistory: any = createAsyncThunk<any, any, any>(
  'app/singleOrder',
  async (id: any, thunkApi: any) => {
    try {
      const response = await AppAPI.singleOrder(id);
      // console.error(response?.data)
      if (
        response.status == 400 ||
        response.status == 401 ||
        response.status == 405 ||
        response.status == 403 ||
        response.status == 404 ||
        response.status == 422 ||
        response.status == 444 ||
        response.status == 500 ||
        response.status == 503
      ) {
        throw response;
      }
      return response.data;
    } catch (error) {
      return thunkApi.rejectWithValue(error);
    }
  },
);

const doGetSingleReturnsBox: any = createAsyncThunk<any, any, any>(
  'app/SingleReturnsBox',
  async (id: any, thunkApi: any) => {
    try {
      const response = await AppAPI.SingleReturnsBox(id);
      // console.error(response?.data)
      if (
        response.status == 400 ||
        response.status == 401 ||
        response.status == 405 ||
        response.status == 403 ||
        response.status == 404 ||
        response.status == 422 ||
        response.status == 444 ||
        response.status == 500 ||
        response.status == 503
      ) {
        throw response;
      }
      return response.data;
    } catch (error) {
      return thunkApi.rejectWithValue(error);
    }
  },
);

const doCancleOrder: any = createAsyncThunk<any, any, any>(
  'app/cancleOrder',
  async (id: any, thunkApi: any) => {
    try {
      const response = await AppAPI.cancleOrder(id);
      // console.error(response?.data)
      if (
        response.status == 400 ||
        response.status == 401 ||
        response.status == 405 ||
        response.status == 403 ||
        response.status == 404 ||
        response.status == 422 ||
        response.status == 444 ||
        response.status == 500 ||
        response.status == 503
      ) {
        throw response;
      }
      return response.data;
    } catch (error) {
      return thunkApi.rejectWithValue(error);
    }
  },
);

const doReOrder: any = createAsyncThunk<any, any, any>(
  'app/reOrder',
  async (id: any, thunkApi: any) => {
    try {
      const response = await AppAPI.reOrder(id);
      // console.error(response?.data)
      if (
        response.status == 400 ||
        response.status == 401 ||
        response.status == 405 ||
        response.status == 403 ||
        response.status == 404 ||
        response.status == 422 ||
        response.status == 444 ||
        response.status == 500 ||
        response.status == 503
      ) {
        throw response;
      }
      return response.data;
    } catch (error) {
      return thunkApi.rejectWithValue(error);
    }
  },
);

const doGetRewardDetails: any = createAsyncThunk<any, any, any>(
  'app/singleReward',
  async (id: number, thunkApi: any) => {
    try {
      const response = await AppAPI.singleReward(id);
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
      return response.data;
    } catch (error) {
      return thunkApi.rejectWithValue(error);
    }
  },
);

const doGetRewards: any = createAsyncThunk<any, any, any>(
  'app/rewards',
  async (_: number, thunkApi: any) => {
    try {
      const response = await AppAPI.rewards();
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
      return response.data;
    } catch (error) {
      return thunkApi.rejectWithValue(error);
    }
  },
);

const doEditRate: any = createAsyncThunk<any, any, any>(
  'app/editRate',
  async (data: any, thunkApi: any) => {
    try {
      const response = await AppAPI.editRate(data);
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
      return response.data;
    } catch (error) {
      return thunkApi.rejectWithValue(error);
    }
  },
);

const doRateProduct: any = createAsyncThunk<any, any, any>(
  'app/rate',
  async (data: any, thunkApi: any) => {
    try {
      const response = await AppAPI.rate(data);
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
      return response.data;
    } catch (error) {
      return thunkApi.rejectWithValue(error);
    }
  },
);

const doUploadRateReel: any = createAsyncThunk<any, any, any>(
  'app/rateWithReel',
  async (data: any, thunkApi: any) => {
    try {
      const response = await AppAPI.rateWithReel(data);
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
      return response.data;
    } catch (error) {
      return thunkApi.rejectWithValue(error);
    }
  },
);

const doGetProductRate: any = createAsyncThunk<any, any, any>(
  'app/productRate',
  async (id: number, thunkApi: any) => {
    try {
      const response = await AppAPI.productRate(id);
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
      return response.data;
    } catch (error) {
      return thunkApi.rejectWithValue(error);
    }
  },
);

const doReturnBox: any = createAsyncThunk<any, any, any>(
  'app/returnBox',
  async (data: any, thunkApi: any) => {
    try {
      const response = await AppAPI.returnBox(data);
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
      return response.data;
    } catch (error) {
      return thunkApi.rejectWithValue(error);
    }
  },
);

const doCancleReturn: any = createAsyncThunk<any, any, any>(
  'app/cancleReturn',
  async (data: any, thunkApi: any) => {
    try {
      const response = await AppAPI.cancleReturn(data);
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
      return response.data;
    } catch (error) {
      return thunkApi.rejectWithValue(error);
    }
  },
);

const doSuccessPaymentOnline: any = createAsyncThunk<any, any, any>(
  'app/paymentOnline',
  async (data, thunkApi: any) => {
    try {
      const response = await AppAPI.paymentOnline(data);
      // console.warn(JSON.stringify(response.data))
      if (
        response.status == 401 ||
        response.status == 422 ||
        response.status == 404 ||
        response.status == 444 ||
        response.status == 403 ||
        response.status == 500 ||
        response.status == 503
      ) {
        throw response;
      }
      return response.data;
    } catch (error) {
      return thunkApi.rejectWithValue(error);
    }
  },
);

const doGetHomeCategories: any = createAsyncThunk<any, any, any>(
  'app/homeCategories',
  async (data, thunkApi: any) => {
    try {
      const response = await AppAPI.homeCategories(data);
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
      return response.data;
    } catch (error) {
      return thunkApi.rejectWithValue(error);
    }
  },
);

const AppThunks = {
  doGetFaqs,
  doGetHomeData,
  doGetProductDetails,
  doGetCategories,
  doGetHomeCategories,
  doGetCategoriesData,
  doGetFavorites,
  doAddFavorites,
  doRemoveFavorites,
  doGetCart,
  doAddToCart,
  doUpdateCart,
  doRemoveFromCart,
  doApplyPromoCode,
  doGetAddresses,
  doAddAddress,
  doDeleteAddress,
  doUpdateAddresses,
  doAddToOrder,
  doReOrder,
  doGetOrderHistory,
  doGetSingleReturnsBox,
  doGetSingleOrderHistory,
  doGetRewardDetails,
  doGetRewards,
  doGetRewardCart,
  doAddToRewardCart,
  doUpdateRewardCart,
  doRemoveFromRewardCart,
  doRateProduct,
  doEditRate,
  doUploadRateReel,
  doGetProductRate,
  doGetAllItems,
  doReturnBox,
  doCancleOrder,
  doGetReturnsBox,
  doCancleReturn,
  doSuccessPaymentOnline,
};

export default AppThunks;
