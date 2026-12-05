import { useState } from "react";

import Swal from "sweetalert2";
import { route } from "ziggy-js";
import { router } from "@inertiajs/react";

// component
import { errorModal } from "@/Components/HelperFunction/AlertMessage";

import { ProductDetailsServices } from "../Services/ProductDetailsServices";

export const useCheckout = () => {
    const checkout = async (item) => {
        // Proceed with the checkout process
        try {
            const checkout = await ProductDetailsServices.checkout(item);

            if (!checkout) {
                Swal.close();

                errorModal(
                    "Checkout Error",
                    "Something went wrong. Please try again.",
                );
            }

            // redirect to the checkout page
            router.get(route("checkout"));
        } catch (error) {
            // Close the loading alert in case of exception
            Swal.close();

            errorModal(
                "Unexpected Error",
                "Please try again later. \n Error info: " + error,
            );
        }
    };

    return { checkout };
};
