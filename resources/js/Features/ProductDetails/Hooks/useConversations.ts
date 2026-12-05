import { useState } from "react";
import { route } from "ziggy-js";
import { router } from "@inertiajs/react";

// Component
import {
    AlertMessage,
    errorModal,
    successModal,
} from "@/Components/HelperFunction/AlertMessage";

// Model type
import { User } from "@/eloquent-types/models";

// Hooks
import { ProductDetailsServices } from "../Services/ProductDetailsServices";

export const useConversations = () => {
    const [isConversation, setIsConversation] = useState(false);
    const [, setMessage] = useState("");

    const startConversation = async (user: User, product, message) => {
        //  If message is empty, prompt user
        if (!message.trim()) {
            AlertMessage(
                "warning",
                "Message Required",
                "Please enter a message to start the conversation.",
                "OK",
            );
            return;
        }

        // If user is not login, prompt user
        if (!user) {
            AlertMessage(
                "warning",
                "Login Required",
                "Please login to chat with the seller",
                "Login Now",
            ).then(
                (result) => result.isConfirmed && router.visit(route("login")),
            );
            return;
        }

        // If the product is own by the owner itself, prompt user
        if (user.user_id === product.seller.user_id) {
            AlertMessage(
                "info",
                "Own Product",
                "This is your own product listing.",
                "OK",
            );
            return;
        }

        // Show the modal conversations
        setIsConversation(true);

        try {
            await ProductDetailsServices.conversations({
                seller_id: product.seller_id,
                product_id: product.product_id,
                message: message,
            });

            // If conversations success
            successModal("Conversation Started", "Redirecting to chat...").then(
                () => {
                    setIsConversation(false);
                    setMessage("");
                    router.visit(route("relove-market.chat"));
                },
            );
        } catch (error) {
            console.error("Conversation error:", error);
            errorModal(
                "Error",
                "Failed to start conversation. Please try again.",
            );
        }
    };

    return { startConversation, setIsConversation, isConversation };
};
