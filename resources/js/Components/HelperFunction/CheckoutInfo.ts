import { route } from "ziggy-js";
import { router } from "@inertiajs/react";

import { GetSelectedVariant } from "./GetSelectedVariant";

import { AlertMessage } from "./AlertMessage";

export const CheckoutInfo = (user, product, selectedVariant, quantity) => {
    // if user not login, prompt warning modal
    if (!user) {
        AlertMessage(
            "warning",
            "Login Required",
            "Please login to continue with your purchase",
            "Login Now",
        ).then((result) => result.isConfirmed && router.visit(route("login")));
        return;
    }

    // if variant is not selected, prompt user
    if (!selectedVariant) {
        AlertMessage(
            "warning",
            "Variant Selection Required",
            "Please select a product variant before proceeding.",
            "Select Variant",
        );
        return;
    }

    // convert variant data into json format
    const variantData = GetSelectedVariant({ selectedVariant, product });

    return [
        {
            user_id: user.user_id,
            product_id: product?.product_id,
            product_name: product?.product_name,
            product_price: parseFloat(product?.product_price),
            product_quantity: product?.product_quantity,
            product_image: product?.product_image[0] || {},
            selected_quantity: quantity,
            selected_variant: JSON.stringify(variantData),
            seller_id: product?.seller_id,
        },
    ];
};
