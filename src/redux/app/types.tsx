interface appState {
  Refresh: boolean;
  added: boolean;
  reOrderd: boolean;
  done: boolean;
  links: any;
  updated: boolean;
  HomeData: {
    categories: any;
    boxes: any;
    banners: any;
    popup: any;
    sections?: any[];
  };
  Categories: any;
  HomeCategories: any;
  CategoriesData: any;
  Favourites: any;
  ProductDetails: any;
  RatingDetails: any;
  AllItems: any;
  Cart: any;
  RewardCart: any;
  PromoValue: any;
  Addresses: any;
  Rewards: any;
  RewardDetlis: any;
  History: any;
  ReturnsBox: any;
  Page: number;
  singleOrder: any;
  Faqs: any;
  Message: any;
  hasError: boolean;
}

export const initialState: appState = {
  Refresh: false,
  added: false,
  reOrderd: false,
  done: false,
  updated: false,
  links: {},
  RewardCart: [],
  RatingDetails: {},
  AllItems: [],
  Page: 0,
  HomeCategories: [],
  HomeData: {
    categories: [],
    boxes: [],
    banners: [],
    popup: {},
    sections: [],
  },
  Categories: [],
  Favourites: [],
  CategoriesData: [],
  ProductDetails: {},
  Cart: [],
  Addresses: [],
  History: [],
  ReturnsBox: [],
  Rewards: [],
  RewardDetlis: {},
  singleOrder: {},
  PromoValue: '',
  Faqs: [],
  Message: '',
  hasError: false,
};
