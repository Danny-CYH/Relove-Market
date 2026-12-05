import { useState } from "react";
import { ProductDetailsServices } from "../Services/ProductDetailsServices";

export const useRecommendations = () => {
    const [productRecommendation, setProductRecommendations] = useState([]);

    const recommendations = async (productId: string) => {
        try {
            // call the product recommendations API
            const res = await ProductDetailsServices.recommendations(productId);

            const listProduct = res.data.recommendations || [];

         
            const similarProduct = listProduct
                .map((item) => {
                    const product = item.product || item;
                    return product
                        ? {
                              ...product,
                              similarity: item.similarity ?? product.similarity,
                              similarity_percentage:
                                  item.similarity_percentage ??
                                  product.similarity_percentage,
                              ai_confidence:
                                  item.ai_confidence ?? product.ai_confidence,
                          }
                        : null;
                })
                .filter(Boolean);
            setProductRecommendations(similarProduct);
        } catch (error) {
            console.error("Error fetching recommendations:", error);
        }
    };

    return { recommendations, productRecommendation };
};
