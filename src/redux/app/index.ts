import {createSlice} from '@reduxjs/toolkit';
import {EntityKeys} from 'src/redux/keys';
import {RootState} from '../store';
import {initialState} from './types';
import thunks from './thunks';

const slice = createSlice({
  name: EntityKeys.APP,
  initialState: initialState,
  reducers: {
    logout: () => initialState,
    changeisUpdated: (state, action) => {
      state.updated = action.payload;
    },
    changeisDone: (state, action) => {
      state.done = action.payload;
    },
    changeAdded: (state, action) => {
      state.added = action.payload;
    },
    changeReOrderd: (state, action) => {
      state.reOrderd = action.payload;
    },
    changePromoValue: (state, action) => {
      state.PromoValue = action.payload;
    },
    chnagePage: (state, action) => {
      state.Page = action.payload;
    },
    changeCategories: (state, action) => {
      state.Categories = action.payload;
    },
    changeFaqs: (state, action) => {
      state.Faqs = action.payload;
    },
    changeAllItems: (state, action) => {
      state.AllItems = action.payload;
    },
    changeReturnsBox: (state, action) => {
      state.ReturnsBox = action.payload;
    },
    changeRefreshHome: (state, action) => {
      state.Refresh = action.payload;
    },
    changeAppMessage: (state, action) => {
      state.Message = action.payload;
    },
    changeAppHasError: (state, action) => {
      state.hasError = action.payload;
    },
    changeHomeCategories: (state, action) => {
      state.HomeCategories = action.payload;
    }
  },
  extraReducers(builder) {
    //doGetHomeData
    builder.addCase(thunks.doGetHomeData.fulfilled, (state, action) => {
      state.HomeData = action.payload?.data;
    });
    builder.addCase(thunks.doGetHomeData.rejected, (state, action: any) => {
      if (action.payload.data.message == 'Validation error.') {
        state.Message = action.payload.data.error;
        state.hasError = true;
      } else {
        if (action?.payload?.status == 444) {
          state.links = action?.payload?.data;
          state.updated = true;
        } else {
          state.Message = action.payload.data.message;
          state.hasError = true;
        }
      }
    });

    //doGetCategories
    builder.addCase(thunks.doGetCategories.fulfilled, (state, action) => {
      state.Categories = state.Categories.concat(
        action.payload?.data?.categories,
      );
      state.Page = action.payload.data?.total_pages;
    });
    builder.addCase(thunks.doGetCategories.rejected, (state, action: any) => {
      if (action.payload.data.message == 'Validation error.') {
        state.Message = action.payload.data.error;
        state.hasError = true;
      } else {
        if (action?.payload?.status == 444) {
          state.links = action?.payload?.data;
          state.updated = true;
        } else {
          state.Message = action.payload.data.message;
          state.hasError = true;
        }
      }
    });

    //doGetHomeCategories
    builder.addCase(thunks.doGetHomeCategories.fulfilled, (state, action) => {
      state.HomeCategories = state.HomeCategories.concat(
        action.payload?.data?.products,
      );
      state.Page = action.payload.data?.total_pages;
    });
    builder.addCase(
      thunks.doGetHomeCategories.rejected,
      (state, action: any) => {
        if (action.payload.data.message == 'Validation error.') {
          state.Message = action.payload.data.error;
          state.hasError = true;
        } else {
          if (action?.payload?.status == 444) {
            state.links = action?.payload?.data;
            state.updated = true;
          } else {
            state.Message = action.payload.data.message;
            state.hasError = true;
          }
        }
      },
    );

    //doGetCategoriesData
    builder.addCase(thunks.doGetCategoriesData.fulfilled, (state, action) => {
      state.CategoriesData = action.payload?.data;
    });
    builder.addCase(
      thunks.doGetCategoriesData.rejected,
      (state, action: any) => {
        if (action.payload.data.message == 'Validation error.') {
          state.Message = action.payload.data.error;
          state.hasError = true;
        } else {
          if (action?.payload?.status == 444) {
            state.links = action?.payload?.data;
            state.updated = true;
          } else {
            state.Message = action.payload.data.message;
            state.hasError = true;
          }
        }
      },
    );

    //doGetFavorites
    builder.addCase(thunks.doGetFavorites.fulfilled, (state, action) => {
      state.Favourites = action.payload?.data;
    });
    builder.addCase(thunks.doGetFavorites.rejected, (state, action: any) => {
      if (action.payload.data.message == 'Validation error.') {
        state.Message = action.payload.data.error;
        state.hasError = true;
      } else {
        if (action?.payload?.status == 444) {
          state.links = action?.payload?.data;
          state.updated = true;
        } else {
          state.Message = action.payload.data.message;
          state.hasError = true;
        }
      }
    });

    //doGetRewardCart
    builder.addCase(thunks.doGetRewardCart.fulfilled, (state, action) => {
      state.RewardCart = action.payload?.data?.rewards;
    });
    builder.addCase(thunks.doGetRewardCart.rejected, (state, action: any) => {
      if (action.payload.data.message == 'Validation error.') {
        state.Message = action.payload.data.error;
        state.hasError = true;
      } else {
        if (action?.payload?.status == 444) {
          state.links = action?.payload?.data;
          state.updated = true;
        } else {
          state.Message = action.payload.data.message;
          state.hasError = true;
        }
      }
    });

    //doAddToRewardCart
    builder.addCase(thunks.doAddToRewardCart.fulfilled, (state, action) => {
      state.added = true;
      state.Message = action.payload.message;
      state.hasError = false;
    });
    builder.addCase(thunks.doAddToRewardCart.rejected, (state, action: any) => {
      if (action.payload.data.message == 'Validation error.') {
        state.Message = action.payload.data.error;
        state.hasError = true;
      } else {
        if (action?.payload?.status == 444) {
          state.links = action?.payload?.data;
          state.updated = true;
        } else {
          state.Message = action.payload.data.message;
          state.hasError = true;
        }
      }
    });

    //doGetCart
    builder.addCase(thunks.doGetCart.fulfilled, (state, action) => {
      state.Cart = action.payload?.data;
    });
    builder.addCase(thunks.doGetCart.rejected, (state, action: any) => {
      if (action.payload.data.message == 'Validation error.') {
        state.Message = action.payload.data.error;
        state.hasError = true;
      } else {
        if (action?.payload?.status == 444) {
          state.links = action?.payload?.data;
          state.updated = true;
        } else {
          state.Message = action.payload.data.message;
          state.hasError = true;
        }
      }
    });

    //doAddToCart
    builder.addCase(thunks.doAddToCart.fulfilled, (state, action) => {
      state.Message = action.payload.message;
      state.hasError = false;
    });
    builder.addCase(thunks.doAddToCart.rejected, (state, action: any) => {
      if (action.payload.data.message == 'Validation error.') {
        state.Message = action.payload.data.error;
        state.hasError = true;
      } else {
        if (action?.payload?.status == 444) {
          state.links = action?.payload?.data;
          state.updated = true;
        } else {
          state.Message = action.payload.data.message;
          state.hasError = true;
        }
      }
    });

    //doApplyPromoCode
    builder.addCase(thunks.doApplyPromoCode.fulfilled, (state, action) => {
      state.PromoValue = action?.payload?.data;
    });
    builder.addCase(thunks.doApplyPromoCode.rejected, (state, action: any) => {
      if (action.payload.data.message == 'Validation error.') {
        state.Message = action.payload.data.error;
        state.hasError = true;
      } else {
        if (action?.payload?.status == 444) {
          state.links = action?.payload?.data;
          state.updated = true;
        } else {
          state.Message = action.payload.data.message;
          state.hasError = true;
        }
      }
    });

    //doGetProductDetails
    builder.addCase(thunks.doGetProductDetails.fulfilled, (state, action) => {
      state.ProductDetails = action.payload?.data;
    });
    builder.addCase(
      thunks.doGetProductDetails.rejected,
      (state, action: any) => {
        if (action.payload.data.message == 'Validation error.') {
          state.Message = action.payload.data.error;
          state.hasError = true;
        } else {
          if (action?.payload?.status == 444) {
            state.links = action?.payload?.data;
            state.updated = true;
          } else {
            state.Message = action.payload.data.message;
            state.hasError = true;
          }
        }
      },
    );

    //doGetAddresses
    builder.addCase(thunks.doGetAddresses.fulfilled, (state, action) => {
      state.Addresses = action.payload?.data;
    });
    builder.addCase(thunks.doGetAddresses.rejected, (state, action: any) => {
      if (action.payload.data.message == 'Validation error.') {
        state.Message = action.payload.data.error;
        state.hasError = true;
      } else {
        if (action?.payload?.status == 444) {
          state.links = action?.payload?.data;
          state.updated = true;
        } else {
          state.Message = action.payload.data.message;
          state.hasError = true;
        }
      }
    });

    //doAddAddress
    builder.addCase(thunks.doAddAddress.fulfilled, (state, action) => {
      state.done = true;
    });
    builder.addCase(thunks.doAddAddress.rejected, (state, action: any) => {
      if (action.payload.data.message == 'Validation error.') {
        state.Message = action.payload.data.error;
        state.hasError = true;
      } else {
        if (action?.payload?.status == 444) {
          state.links = action?.payload?.data;
          state.updated = true;
        } else {
          state.Message = action.payload.data.message;
          state.hasError = true;
        }
      }
    });

    //doUpdateAddresses
    builder.addCase(thunks.doUpdateAddresses.fulfilled, (state, action) => {
      state.done = true;
    });
    builder.addCase(thunks.doUpdateAddresses.rejected, (state, action: any) => {
      if (action.payload.data.message == 'Validation error.') {
        state.Message = action.payload.data.error;
        state.hasError = true;
      } else {
        if (action?.payload?.status == 444) {
          state.links = action?.payload?.data;
          state.updated = true;
        } else {
          state.Message = action.payload.data.message;
          state.hasError = true;
        }
      }
    });

    //doGetFaqs
    builder.addCase(thunks.doGetFaqs.fulfilled, (state, action) => {
      state.Faqs = state.Faqs?.concat(action.payload?.data?.faqs);
      state.Page = action.payload?.data?.total_pages;
    });
    builder.addCase(thunks.doGetFaqs.rejected, (state, action: any) => {
      if (action.payload.data.message == 'Validation error.') {
        state.Message = action.payload.data.error;
        state.hasError = true;
      } else {
        if (action?.payload?.status == 444) {
          state.links = action?.payload?.data;
          state.updated = true;
        } else {
          state.Message = action.payload.data.message;
          state.hasError = true;
        }
      }
    });

    //doAddToOrder
    builder.addCase(thunks.doAddToOrder.fulfilled, (state, action) => {
      // state.added = true
    });
    builder.addCase(thunks.doAddToOrder.rejected, (state, action: any) => {
      if (action.payload.data.message == 'Validation error.') {
        state.Message = action.payload.data.error;
        state.hasError = true;
      } else {
        if (action?.payload?.status == 444) {
          state.links = action?.payload?.data;
          state.updated = true;
        } else {
          state.Message = action.payload.data.message;
          state.hasError = true;
        }
      }
    });

    //doGetOrderHistory
    builder.addCase(thunks.doGetOrderHistory.fulfilled, (state, action) => {
      state.History = action.payload?.data;
    });
    builder.addCase(thunks.doGetOrderHistory.rejected, (state, action: any) => {
      if (action.payload.data.message == 'Validation error.') {
        state.Message = action.payload.data.error;
        state.hasError = true;
      } else {
        if (action?.payload?.status == 444) {
          state.links = action?.payload?.data;
          state.updated = true;
        } else {
          state.Message = action.payload.data.message;
          state.hasError = true;
        }
      }
    });

    //doGetReturnsBox
    builder.addCase(thunks.doGetReturnsBox.fulfilled, (state, action) => {
      state.ReturnsBox = action.payload?.data;
    });
    builder.addCase(thunks.doGetReturnsBox.rejected, (state, action: any) => {
      if (action.payload.data.message == 'Validation error.') {
        state.Message = action.payload.data.error;
        state.hasError = true;
      } else {
        if (action?.payload?.status == 444) {
          state.links = action?.payload?.data;
          state.updated = true;
        } else {
          state.Message = action.payload.data.message;
          state.hasError = true;
        }
      }
    });

    //doGetSingleOrderHistory
    builder.addCase(
      thunks.doGetSingleOrderHistory.fulfilled,
      (state, action) => {
        state.singleOrder = action.payload?.data;
      },
    );
    builder.addCase(
      thunks.doGetSingleOrderHistory.rejected,
      (state, action: any) => {
        if (action.payload.data.message == 'Validation error.') {
          state.Message = action.payload.data.error;
          state.hasError = true;
        } else {
          if (action?.payload?.status == 444) {
            state.links = action?.payload?.data;
            state.updated = true;
          } else {
            state.Message = action.payload.data.message;
            state.hasError = true;
          }
        }
      },
    );

    //doGetSingleReturnsBox
    builder.addCase(thunks.doGetSingleReturnsBox.fulfilled, (state, action) => {
      state.singleOrder = action.payload?.data;
    });
    builder.addCase(
      thunks.doGetSingleReturnsBox.rejected,
      (state, action: any) => {
        if (action.payload.data.message == 'Validation error.') {
          state.Message = action.payload.data.error;
          state.hasError = true;
        } else {
          if (action?.payload?.status == 444) {
            state.links = action?.payload?.data;
            state.updated = true;
          } else {
            state.Message = action.payload.data.message;
            state.hasError = true;
          }
        }
      },
    );

    //doGetRewards
    builder.addCase(thunks.doGetRewards.fulfilled, (state, action) => {
      state.Rewards = action.payload?.data;
    });
    builder.addCase(thunks.doGetRewards.rejected, (state, action: any) => {
      if (action.payload.data.message == 'Validation error.') {
        state.Message = action.payload.data.error;
        state.hasError = true;
      } else {
        if (action?.payload?.status == 444) {
          state.links = action?.payload?.data;
          state.updated = true;
        } else {
          state.Message = action.payload.data.message;
          state.hasError = true;
        }
      }
    });

    //doGetRewardDetails
    builder.addCase(thunks.doGetRewardDetails.fulfilled, (state, action) => {
      state.RewardDetlis = action.payload?.data;
    });
    builder.addCase(
      thunks.doGetRewardDetails.rejected,
      (state, action: any) => {
        if (action.payload.data.message == 'Validation error.') {
          state.Message = action.payload.data.error;
          state.hasError = true;
        } else {
          if (action?.payload?.status == 444) {
            state.links = action?.payload?.data;
            state.updated = true;
          } else {
            state.Message = action.payload.data.message;
            state.hasError = true;
          }
        }
      },
    );

    //doGetProductRate
    builder.addCase(thunks.doGetProductRate.fulfilled, (state, action) => {
      state.RatingDetails = action.payload?.data;
    });
    builder.addCase(thunks.doGetProductRate.rejected, (state, action: any) => {
      if (action.payload.data.message == 'Validation error.') {
        state.Message = action.payload.data.error;
        state.hasError = true;
      } else {
        if (action?.payload?.status == 444) {
          state.links = action?.payload?.data;
          state.updated = true;
        } else {
          state.Message = action.payload.data.message;
          state.hasError = true;
        }
      }
    });

    //doGetAllItems
    builder.addCase(thunks.doGetAllItems.fulfilled, (state, action) => {
      state.AllItems = state.AllItems.concat(action.payload?.data?.items);
      state.Page = action.payload?.data?.total_pages;
    });
    builder.addCase(thunks.doGetAllItems.rejected, (state, action: any) => {
      if (action.payload.data.message == 'Validation error.') {
        state.Message = action.payload.data.error;
        state.hasError = true;
      } else {
        if (action?.payload?.status == 444) {
          state.links = action?.payload?.data;
          state.updated = true;
        } else {
          state.Message = action.payload.data.message;
          state.hasError = true;
        }
      }
    });

    //doRateProduct
    builder.addCase(thunks.doRateProduct.rejected, (state, action: any) => {
      if (action.payload.data.message == 'Validation error.') {
        state.Message = action.payload.data.error;
        state.hasError = true;
      } else {
        if (action?.payload?.status == 444) {
          state.links = action?.payload?.data;
          state.updated = true;
        } else {
          state.Message = action.payload.data.message;
          state.hasError = true;
        }
      }
    });

    //doEditRate
    builder.addCase(thunks.doEditRate.rejected, (state, action: any) => {
      if (action.payload.data.message == 'Validation error.') {
        state.Message = action.payload.data.error;
        state.hasError = true;
      } else {
        if (action?.payload?.status == 444) {
          state.links = action?.payload?.data;
          state.updated = true;
        } else {
          state.Message = action.payload.data.message;
          state.hasError = true;
        }
      }
    });

    //doUploadRateReel
    builder.addCase(thunks.doUploadRateReel.rejected, (state, action: any) => {
      if (action.payload.data.message == 'Validation error.') {
        state.Message = action.payload.data.error;
        state.hasError = true;
      } else {
        if (action?.payload?.status == 444) {
          state.links = action?.payload?.data;
          state.updated = true;
        } else {
          state.Message = action.payload.data.message;
          state.hasError = true;
        }
      }
    });

    //doReturnBox
    builder.addCase(thunks.doReturnBox.fulfilled, (state, action) => {
      state.done = true;
      state.Message = action.payload.message;
      state.hasError = false;
    });
    builder.addCase(thunks.doReturnBox.rejected, (state, action: any) => {
      if (action.payload.data.message == 'Validation error.') {
        state.Message = action.payload.data.error;
        state.hasError = true;
      } else {
        if (action?.payload?.status == 444) {
          state.links = action?.payload?.data;
          state.updated = true;
        } else {
          state.Message = action.payload.data.message;
          state.hasError = true;
        }
      }
    });

    //doCancleOrder
    builder.addCase(thunks.doCancleOrder.fulfilled, (state, action) => {
      state.done = true;
      state.Message = action.payload.message;
      state.hasError = false;
    });
    builder.addCase(thunks.doCancleOrder.rejected, (state, action: any) => {
      if (action.payload.data.message == 'Validation error.') {
        state.Message = action.payload.data.error;
        state.hasError = true;
      } else {
        if (action?.payload?.status == 444) {
          state.links = action?.payload?.data;
          state.updated = true;
        } else {
          state.Message = action.payload.data.message;
          state.hasError = true;
        }
      }
    });

    //doReOrder
    builder.addCase(thunks.doReOrder.fulfilled, (state, action) => {
      state.reOrderd = true;
      state.Message = action.payload.message;
      state.hasError = false;
    });
    builder.addCase(thunks.doReOrder.rejected, (state, action: any) => {
      if (action.payload.data.message == 'Validation error.') {
        state.Message = action.payload.data.error;
        state.hasError = true;
      } else {
        if (action?.payload?.status == 444) {
          state.links = action?.payload?.data;
          state.updated = true;
        } else {
          state.Message = action.payload.data.message;
          state.hasError = true;
        }
      }
    });

    //doCancleReturn
    builder.addCase(thunks.doCancleReturn.fulfilled, (state, action) => {
      state.done = true;
      state.Message = action.payload.message;
      state.hasError = false;
    });
    builder.addCase(thunks.doCancleReturn.rejected, (state, action: any) => {
      if (action.payload.data.message == 'Validation error.') {
        state.Message = action.payload.data.error;
        state.hasError = true;
      } else {
        if (action?.payload?.status == 444) {
          state.links = action?.payload?.data;
          state.updated = true;
        } else {
          state.Message = action.payload.data.message;
          state.hasError = true;
        }
      }
    });
  },
});

export const selectRewards = (state: RootState) => state.app.Rewards;
export const selectRewardDetlis = (state: RootState) => state.app.RewardDetlis;
export const selectSingleOrder = (state: RootState) => state.app.singleOrder;
export const selectAdded = (state: RootState) => state.app.added;
export const selectReOrderd = (state: RootState) => state.app.reOrderd;
export const selectDone = (state: RootState) => state.app.done;
export const selectAppLinks = (state: RootState) => state.app.links;
export const selectIsUpdated = (state: RootState) => state.app.updated;
export const selectHomeData = (state: RootState) => state.app.HomeData;
export const selectRewardCartData = (state: RootState) => state.app.RewardCart;
export const selectCartData = (state: RootState) => state.app.Cart;
export const selectAddresses = (state: RootState) => state.app.Addresses;
export const selectHistory = (state: RootState) => state.app.History;
export const selectCategories = (state: RootState) => state.app.Categories;
export const selectCategoriesData = (state: RootState) =>
  state.app.CategoriesData;
export const selectFavourites = (state: RootState) => state.app.Favourites;
export const selectProductDetails = (state: RootState) =>
  state.app.ProductDetails;
export const selectFaqs = (state: RootState) => state.app.Faqs;
export const selectPromoValue = (state: RootState) => state.app.PromoValue;
export const selectRatingDetails = (state: RootState) =>
  state.app.RatingDetails;
export const selectHomeCategories = (state: RootState) =>
  state.app.HomeCategories;
export const selectAllItems = (state: RootState) => state.app.AllItems;
export const selectAppPage = (state: RootState) => state.app.Page;
export const selectReturnsBox = (state: RootState) => state.app.ReturnsBox;
export const selectRefreshHome = (state: RootState) => state.app.Refresh;
export const selectAppMessage = (state: RootState) => state.app.Message;
export const selectAppHasError = (state: RootState) => state.app.hasError;

const AppSlice = {
  slice,
  logout: slice.actions.logout,
  changeisUpdated: slice.actions.changeisUpdated,
  changeisDone: slice.actions.changeisDone,
  changeAdded: slice.actions.changeAdded,
  chnagePage: slice.actions.chnagePage,
  changeCategories: slice.actions.changeCategories,
  changeFaqs: slice.actions.changeFaqs,
  changeAllItems: slice.actions.changeAllItems,
  changeReturnsBox: slice.actions.changeReturnsBox,
  changeRefreshHome: slice.actions.changeRefreshHome,
  changeReOrderd: slice.actions.changeReOrderd,
  changeAppMessage: slice.actions.changeAppMessage,
  changeAppHasError: slice.actions.changeAppHasError,
  changeHomeCategories: slice.actions.changeHomeCategories
};
export default AppSlice;
