import { useState } from "react";
import { ProductWishlistServices } from "../Services/ProductWishlistServices";

import { errorModal } from "@/Components/HelperFunction/AlertMessage";

export const useWishlist = () => {
    const [isWishlist, setIsWishlit] = useState(false);

    const isWishlisted = async (productId: string) => {
        try {
            const response =
                await ProductWishlistServices.isWishlist(productId);

            setIsWishlit(response.data.is_wishlisted);
        } catch (error) {
            errorModal(
                "Something when wrong",
                "Try to reload the page or wait for a moment and try again",
            );
        }
    };

    return { isWishlisted, isWishlist };
};
