import { useState } from "react";

import {
    successModal,
    errorModal,
} from "@/Components/HelperFunction/AlertMessage";
import { ProductReviewServices } from "../Services/ProductReviewServices";

export const useReview = () => {
    const [reviews, setReviews] = useState([]);

    // Func for fetching all review of the product
    const loadReview = async (productId: string) => {
        try {
            const response = await ProductReviewServices.getReview(productId);

            setReviews(response.data.reviews);
        } catch (error) {
            errorModal("Opps", "Error fetching reviews: " + error);
        }
    };

    //  Func for adding the review of the product
    const addReview = async (review) => {
        try {
            // Call add review services API
            const response = await ProductReviewServices.addReview(review);

            const newReview = response.data.review;
            if (!newReview) {
                throw new Error("Review response did not include a review.");
            }

            setReviews(newReview);

            successModal("Success", "Review submitted successfully!");
        } catch (error) {
            errorModal("Opps !", "Error adding reviews: " + error);
        }
    };

    return { loadReview, addReview, reviews };
};
