import { api } from "../_axios"


const reelsNumbers = (id: number) => api.get(`reels/${id}/get-numbers`)
const reels = (id: any) => api.get(`reels?${id}`)
const likeReel = (id: number) => api.post(`reels/${id}/like`)
const unlikeReel = (id: number) => api.post(`reels/${id}/remove-like`)

const share = (id: number) => api.post(`reels/${id}/share`)
const comments = (id: number) => api.get(`reels/${id}`)
const AddComment = (data: any) => api.post(`reels/${data?.id}/comment`, data?.data)
const likeComment = (id: number) => api.post(`comments/${id}/like`)
const dislikeComment = (id: number) => api.post(`comments/${id}/dislike`)
const removelikeComment = (id: number) => api.post(`comments/${id}/remove-like-dislike`)



const ReelsAPI = {
    reelsNumbers,
    reels,
    likeReel,
    unlikeReel,
    share,
    comments,
    AddComment,
    likeComment,
    dislikeComment,
    removelikeComment
};

export default ReelsAPI;
