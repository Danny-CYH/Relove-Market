import { homeServices } from "../Services/homeServices";
import { useState } from "react";

export const useImgSearch = () => {
    const [imgResults, setImgResults] = useState([]);
    const [isLoading, setIsLoading] = useState(false);

    const fetchImgSearch = async (file) => {
        const formData = new FormData();
        formData.append("image", file);

        try {
            // call API for searching the product via image
            const response = await homeServices.imgSearch(formData);

            // applied the response to the img results
            setImgResults(response.data || []);
        } catch (error) {
            console.error("Image search failed:", error);
            setImgResults([]);
        } finally {
            setIsLoading(false);
        }
    };

    return { fetchImgSearch, imgResults, isLoading, setIsLoading };
};
