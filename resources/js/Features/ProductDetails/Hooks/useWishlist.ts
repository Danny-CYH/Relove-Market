import { useState } from "react";
import { route } from "ziggy-js";

// Hooks
import { ProductWishlistServices } from "../Services/ProductWishlistServices";

// Component
import {
    AlertMessage,
    errorModal,
} from "@/Components/HelperFunction/AlertMessage";

export const useWishlist = () => {
    const [isWishlist, setIsWishlit] = useState(false);

    // Func for checking the product is wishlisted or not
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

    // Func for adding product into the wishlist
    const addToWishlist = async (user, productId, selectedVariant) => {
        let wishlistProduct = {};
        let variantInfo = {};

        try {
            if (!user) {
                AlertMessage(
                    "warning",
                    "Login Required",
                    "You need to log in to add items to your wishlist.",
                    "Login Now",
                ).then((result) => {
                    if (result.isConfirmed) {
                        window.location.href = route("login");
                    }
                });
                return false;
            }

            // If product have variant options
            if (selectedVariant) {
                let variantCombination = JSON.parse(
                    selectedVariant.variant_combination,
                );

                variantInfo = {
                    variant_id: selectedVariant.variant_id,
                    variant_combination: variantCombination,
                    price: selectedVariant.price,
                    quantity: selectedVariant.quantity,
                };
            }

            // add value into the wishlist product object
            wishlistProduct = {
                product_id: productId,
                selected_variant: variantInfo,
            };

            // Calling add to wishlist API
            await ProductWishlistServices.addWishlist(wishlistProduct);

            AlertMessage(
                "success",
                "Added to Wishlist!",
                "This item has been successfully added to your wishlist.",
                "OK",
                4000,
                true,
            );

            // recall the iswishlisted API call to refresh the page
            await ProductWishlistServices.isWishlist(productId);
        } catch (error) {
            console.error("💥 Error in save_wishlist:", error);

            errorModal(
                "Error",
                "Failed to add product to wishlist." + error,
                "OK",
            );

            return false;
        }
    };

    return { isWishlisted, addToWishlist, isWishlist };
};
