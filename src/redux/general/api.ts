import { api } from "../_axios"

const countries = () => api.get('countries')
const cities = (id: number) => api.get(`cities/${id}`)
const areas = (id: number) => api.get(`areas/${id}`)

const notifications = () => api.get(`notifications`)
const seenNotifications = () => api.post(`notifications`)

const search = (data?: any) => api.get(`search`, data)
const attributes = () => api.get(`attributes`)

const giftWraps = () => api.get(`gift-wraps`)
const giftCards = () => api.get(`gift-cards`)

const customBox = (data: any) => api.post(`custom-box`, { variants: data })

const uploadFile = (file: any) => api.post('upload-file', file)

const rateStore = () => api.post('store-rate')
const shareApp = () => api.post('app-share')

const AllRatings = () => api.get('my-ratings')
const deleteRating = (id: number) => api.delete(`ratings/${id}`)

const GeneralAPI = {
    countries,
    cities,
    areas,

    notifications,
    seenNotifications,

    search,
    attributes,

    giftWraps,
    giftCards,
    customBox,

    uploadFile,

    rateStore,
    shareApp,

    AllRatings,
    deleteRating
};

export default GeneralAPI;
