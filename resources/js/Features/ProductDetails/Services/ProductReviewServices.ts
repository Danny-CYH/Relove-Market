import axios from "axios";
import { route } from "ziggy-js";

export const ProductReviewServices = {
    getReview: () => {
        return axios.get(route(""));
    },

    addReview: (review) => {
        return axios.post(route("make-review", review));
    },

    editReview: (review) => {
        return axios.patch(route("", review));
    },

    deleteReview: (reviewId: string) => {
        return axios.delete(route("", reviewId));
    },
};
