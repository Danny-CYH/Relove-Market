import axios from "axios";
import { route } from "ziggy-js";

export const ProductReviewServices = {
    // Due to load product review not required user login, so the API style would be not same
    getReview: (productId: string) => {
        return axios.get(route("relove-market.review.get", productId));
    },

    addReview: (review) => {
        return axios.post(route("review.store"), review);
    },

    editReview: (review) => {
        return axios.patch(route("", review));
    },

    deleteReview: (reviewId: string) => {
        return axios.delete(route("", reviewId));
    },
};
