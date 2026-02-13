import { api } from "../_axios"

const home = () => api.get('home')
const productDetails = (id: number) => api.get(`products/${id}`)
const categories = (data: any) => api.get(`categories${data}`)
const categoriesData = (id?: number) => api.get(`categories/${id}`)
const favorites = () => api.get(`favorites`)
const addFavorites = (id: number) => api.post(`favorites`, { product_id: id })
const removeFavorites = (id: number) => api.delete(`favorites/${id}`)

const rewardCart = () => api.get(`rewards-cart`)
const addToRewardCart = (data: any) => api.post(`rewards-cart`, data)
const updateRewardCart = (data: any) => api.post(`update-rewards-cart-reward-quantity`, data)
const removeFromRewardCart = (id: number) => api.delete(`rewards-cart/${id}`)

const cart = () => api.get(`cart`)
const addToCart = (data: any) => api.post(`cart`, data)
const updateCart = (data: any) => api.post(`update-cart-product-quantity`, data)
const removeFromCart = (id: number) => api.delete(`cart/${id}`)
const applypromo = (data: any) => api.post(`promo-code`, data)

const addresses = () => api.get(`addresses`)
const addAddress = (data: any) => api.post(`addresses`, data)
const updateAddress = (data: any) => api.post(`addresses/${data?.id}`, data?.data)
const deleteAddress = (id: number) => api.delete(`addresses/${id}`)

const addToOrder = (data: any) => api.post(`orders`, data, { headers: { 'Content-Type': 'application/json' } })
const orders = () => api.get(`orders`)
const singleOrder = (id: number) => api.get(`orders/${id}`)
const cancleOrder = (id: number) => api.delete(`orders/${id}`)
const reOrder = (id: number) => api.post(`re-order/${id}`)


const rewards = () => api.get(`rewards`)
const singleReward = (id: number) => api.get(`rewards/${id}`)

const editRate = (data: any) => api.post(`ratings/${data?.id}`, data?.data)
const rate = (data: any) => api.post(`ratings`, data)
const rateWithReel = (data: any) => api.post(`upload-reel`, data)
const productRate = (id: number) => api.get(`products/${id}/ratings`,)

const faqs = (search: any) => api.get(`faqs${search}`)

const items = (search: any) => api.get(`items${search}`)

const returnBox = (data: any) => api.post(`return-requests`, data)
const returnsBox = () => api.get(`return-requests`)
const SingleReturnsBox = (id: number) => api.get(`return-requests/${id}`)
const cancleReturn = (id: number) => api.delete(`return-requests/${id}`)
const paymentOnline = (data: any) => api.post(`update-orders-payment-status`, data)

const homeCategories = (id: number) => api.get(`sections/${id}/products`)



const AppAPI = {
    home,
    productDetails,
    categories,
    categoriesData,
    favorites,
    addFavorites,
    removeFavorites,

    cart,
    addToCart,
    removeFromCart,
    updateCart,
    applypromo,

    rewardCart,
    addToRewardCart,
    updateRewardCart,
    removeFromRewardCart,

    addresses,
    addAddress,
    updateAddress,
    deleteAddress,

    addToOrder,
    orders,
    singleOrder,
    cancleOrder,
    reOrder,

    rewards,
    singleReward,

    editRate,
    rate,
    rateWithReel,
    productRate,

    faqs,
    items,

    returnBox,
    returnsBox,
    SingleReturnsBox,
    cancleReturn,
    paymentOnline,
    homeCategories
};

export default AppAPI;
