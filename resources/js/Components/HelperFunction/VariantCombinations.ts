export const VariantCombinations = (variant) => {
    if (!variant) return "Standard";

    if (variant.variant_key) {
        return variant.variant_key;
    }

    // const combination = parseVariantCombination(variant);
    if (Object.keys(variant).length > 0) {
        return Object.values(variant).join(" - ");
    }

    return "Standard";
};
