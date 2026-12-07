import { useCallback, useEffect, useRef, useState } from "react";
import {
    Filter,
    Search,
    SlidersHorizontal,
    Sparkles,
    X,
} from "lucide-react";

import Footer from "@/Components/Ui/Footer";
import Navbar from "@/Components/Ui/Navbar";
import { ProductCard } from "@/Components/Ui/ProductCard";
import { MobileFilterModal } from "@/Components/BuyerPage/ShopPage/MobileFilterModal";

const conditionOptions = ["Excellent", "Good", "Fair", "Like New"];

const sortOptions = [
    { value: "recommended", label: "Recommended" },
    { value: "newest", label: "Newest first" },
    { value: "price-low", label: "Price: low to high" },
    { value: "price-high", label: "Price: high to low" },
    { value: "rating", label: "Top rated" },
];

export default function ShopPage({ list_shoppingItem, list_categoryItem }) {
    const [products, setProducts] = useState(list_shoppingItem?.data || []);
    const [currentPage, setCurrentPage] = useState(
        list_shoppingItem?.current_page || 1,
    );
    const [lastPage, setLastPage] = useState(list_shoppingItem?.last_page || 1);
    const [totalProducts, setTotalProducts] = useState(
        list_shoppingItem?.total || 0,
    );
    const [searchQuery, setSearchQuery] = useState("");
    const [debouncedSearch, setDebouncedSearch] = useState("");
    const [selectedCategories, setSelectedCategories] = useState([]);
    const [selectedConditions, setSelectedConditions] = useState([]);
    const [priceRange, setPriceRange] = useState([0, ""]);
    const [sortBy, setSortBy] = useState("newest");
    const [filterPanelOpen, setFilterPanelOpen] = useState(false);
    const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);
    const [loading, setLoading] = useState(false);
    const [loadingMore, setLoadingMore] = useState(false);
    const [error, setError] = useState("");

    const sentinelRef = useRef(null);
    const activeRequestRef = useRef(null);
    const requestIdRef = useRef(0);
    const loadingRef = useRef(false);
    const previousFilterKeyRef = useRef(null);

    const toggleCategory = (category) => {
        setSelectedCategories((previous) =>
            previous.includes(category)
                ? previous.filter((item) => item !== category)
                : [...previous, category],
        );
    };

    const toggleCondition = (condition) => {
        setSelectedConditions((previous) =>
            previous.includes(condition)
                ? previous.filter((item) => item !== condition)
                : [...previous, condition],
        );
    };

    const handlePriceInputChange = (index, value) => {
        const nextRange = [...priceRange];
        nextRange[index] =
            value === ""
                ? index === 0
                    ? 0
                    : ""
                : Number.parseInt(value, 10) || 0;
        setPriceRange(nextRange);
    };

    const resetFilters = () => {
        setSearchQuery("");
        setDebouncedSearch("");
        setSelectedCategories([]);
        setSelectedConditions([]);
        setPriceRange([0, ""]);
        setSortBy("newest");
        setMobileFiltersOpen(false);
        setFilterPanelOpen(false);
    };

    const fetchProducts = useCallback(
        async (page = 1) => {
            if (page > 1 && loadingRef.current) return;

            activeRequestRef.current?.abort();
            const controller = new AbortController();
            const requestId = ++requestIdRef.current;
            activeRequestRef.current = controller;
            loadingRef.current = true;
            setError("");

            if (page === 1) {
                setLoading(true);
                setLoadingMore(false);
                setProducts([]);
                setCurrentPage(1);
            } else {
                setLoadingMore(true);
            }

            const params = new URLSearchParams({
                page: page.toString(),
                sort_by: sortBy,
            });

            if (debouncedSearch.trim()) {
                params.append("search", debouncedSearch.trim());
            }
            selectedCategories.forEach((category) =>
                params.append("categories[]", category),
            );
            selectedConditions.forEach((condition) =>
                params.append("conditions[]", condition),
            );
            params.append("price_range[]", priceRange[0].toString());
            params.append("price_range[]", priceRange[1].toString());

            try {
                const response = await fetch(`/api/shopping?${params}`, {
                    method: "GET",
                    headers: {
                        "X-Requested-With": "XMLHttpRequest",
                    },
                    signal: controller.signal,
                });

                if (!response.ok) {
                    throw new Error(`Product request failed (${response.status})`);
                }

                const data = await response.json();
                if (!data.success) {
                    throw new Error(data.message || "Unable to load products.");
                }

                const pageData = data.list_shoppingItem;
                const nextProducts = pageData?.data || [];
                setProducts((previous) => {
                    if (page === 1) return nextProducts;
                    const existing = new Map(
                        previous.map((product) => [product.product_id, product]),
                    );
                    nextProducts.forEach((product) =>
                        existing.set(product.product_id, product),
                    );
                    return Array.from(existing.values());
                });
                setCurrentPage(pageData?.current_page || page);
                setLastPage(pageData?.last_page || 1);
                setTotalProducts(pageData?.total || 0);
            } catch (requestError) {
                if (requestError.name !== "AbortError") {
                    console.error("Unable to load shop products:", requestError);
                    setError(requestError.message || "Unable to load products.");
                }
            } finally {
                if (requestId === requestIdRef.current) {
                    activeRequestRef.current = null;
                    loadingRef.current = false;
                    setLoading(false);
                    setLoadingMore(false);
                }
            }
        },
        [
            debouncedSearch,
            priceRange,
            selectedCategories,
            selectedConditions,
            sortBy,
        ],
    );

    useEffect(() => {
        const timeout = window.setTimeout(
            () => setDebouncedSearch(searchQuery),
            350,
        );
        return () => window.clearTimeout(timeout);
    }, [searchQuery]);

    useEffect(() => {
        const filterKey = JSON.stringify([
            debouncedSearch,
            selectedCategories,
            selectedConditions,
            priceRange,
            sortBy,
        ]);
        if (previousFilterKeyRef.current === null) {
            previousFilterKeyRef.current = filterKey;
            return;
        }
        if (previousFilterKeyRef.current === filterKey) {
            return;
        }
        previousFilterKeyRef.current = filterKey;
        fetchProducts(1);
    }, [fetchProducts]);

    useEffect(
        () => () => activeRequestRef.current?.abort(),
        [],
    );

    useEffect(() => {
        const sentinel = sentinelRef.current;
        if (
            !sentinel ||
            loading ||
            loadingMore ||
            error ||
            currentPage >= lastPage ||
            typeof IntersectionObserver === "undefined"
        ) {
            return;
        }

        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) fetchProducts(currentPage + 1);
            },
            { rootMargin: "400px 0px" },
        );

        observer.observe(sentinel);
        return () => observer.disconnect();
    }, [currentPage, error, fetchProducts, lastPage, loading, loadingMore]);

    const activeFilterCount =
        selectedCategories.length +
        selectedConditions.length +
        (priceRange[0] !== 0 || priceRange[1] !== "" ? 1 : 0);
    const hasMore = currentPage < lastPage;

    return (
        <div className="min-h-screen flex flex-col bg-[#f7f8f4]">
            <Navbar />

            <main className="mx-auto w-full max-w-[1440px] flex-1 px-4 pb-16 pt-28 sm:px-6 lg:px-10 lg:pt-32">
                <header className="mb-8">
                    <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-[#e8f0e7] px-3 py-1 text-xs font-semibold uppercase tracking-[0.16em] text-[#35644b]">
                        <Sparkles className="h-3.5 w-3.5" />
                        A better kind of find
                    </div>
                    <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
                        <div>
                            <h1 className="text-3xl font-semibold tracking-tight text-[#23372b] sm:text-4xl">
                                Find your next favourite.
                            </h1>
                            <p className="mt-2 max-w-2xl text-sm leading-6 text-[#68766b] sm:text-base">
                                One-of-a-kind pre-loved pieces, ready for their
                                next chapter.
                            </p>
                        </div>
                        <p className="text-sm font-medium text-[#68766b]">
                            {totalProducts.toLocaleString()} pieces to explore
                        </p>
                    </div>
                </header>

                <nav
                    aria-label="Shop by category"
                    className="mb-5 flex gap-2 overflow-x-auto pb-2"
                >
                    <button
                        type="button"
                        onClick={() => setSelectedCategories([])}
                        aria-pressed={selectedCategories.length === 0}
                        className={`shrink-0 rounded-full px-4 py-2 text-sm font-medium transition ${
                            selectedCategories.length === 0
                                ? "bg-[#315e45] text-white"
                                : "bg-white text-[#526257] ring-1 ring-[#e1e7df] hover:bg-[#eff4ed]"
                        }`}
                    >
                        All finds
                    </button>
                    {list_categoryItem?.map((category) => {
                        const selected = selectedCategories.includes(
                            category.category_name,
                        );
                        return (
                            <button
                                type="button"
                                key={category.category_id}
                                onClick={() =>
                                    toggleCategory(category.category_name)
                                }
                                aria-pressed={selected}
                                className={`shrink-0 rounded-full px-4 py-2 text-sm font-medium transition ${
                                    selected
                                        ? "bg-[#315e45] text-white"
                                        : "bg-white text-[#526257] ring-1 ring-[#e1e7df] hover:bg-[#eff4ed]"
                                }`}
                            >
                                {category.category_name}
                            </button>
                        );
                    })}
                </nav>

                <section
                    aria-label="Search and product filters"
                    className="sticky top-16 z-30 mb-6 rounded-2xl border border-[#e3e9e1] bg-white/95 p-3 shadow-sm backdrop-blur sm:p-4"
                >
                    <div className="flex flex-col gap-3 sm:flex-row">
                        <label className="relative min-w-0 flex-1">
                            <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-[#819087]" />
                            <input
                                type="search"
                                value={searchQuery}
                                onChange={(event) =>
                                    setSearchQuery(event.target.value)
                                }
                                placeholder="Search clothing, homeware, accessories..."
                                aria-label="Search products"
                                className="w-full rounded-xl border-0 bg-[#f5f7f3] py-3 pl-11 pr-4 text-sm text-[#28392e] placeholder:text-[#89968c] focus:ring-2 focus:ring-[#8eaa91]"
                            />
                        </label>

                        <button
                            type="button"
                            onClick={() => setMobileFiltersOpen(true)}
                            className="inline-flex items-center justify-center gap-2 rounded-xl border border-[#dfe7dd] px-4 py-3 text-sm font-semibold text-[#385a43] transition hover:bg-[#f4f7f2] lg:hidden"
                        >
                            <SlidersHorizontal className="h-4 w-4" />
                            Filters
                            {activeFilterCount > 0 && (
                                <span className="rounded-full bg-[#315e45] px-2 py-0.5 text-xs text-white">
                                    {activeFilterCount}
                                </span>
                            )}
                        </button>

                        <button
                            type="button"
                            onClick={() => setFilterPanelOpen((open) => !open)}
                            aria-expanded={filterPanelOpen}
                            className="hidden items-center justify-center gap-2 rounded-xl border border-[#dfe7dd] px-4 py-3 text-sm font-semibold text-[#385a43] transition hover:bg-[#f4f7f2] lg:inline-flex"
                        >
                            <Filter className="h-4 w-4" />
                            Filters
                            {activeFilterCount > 0 && (
                                <span className="rounded-full bg-[#315e45] px-2 py-0.5 text-xs text-white">
                                    {activeFilterCount}
                                </span>
                            )}
                        </button>

                        <label className="relative sm:w-52">
                            <span className="sr-only">Sort products</span>
                            <select
                                value={sortBy}
                                onChange={(event) => setSortBy(event.target.value)}
                                className="w-full appearance-none rounded-xl border border-[#dfe7dd] bg-white py-3 pl-4 pr-10 text-sm font-medium text-[#385a43] focus:border-[#8eaa91] focus:ring-[#8eaa91]"
                            >
                                {sortOptions.map((option) => (
                                    <option key={option.value} value={option.value}>
                                        {option.label}
                                    </option>
                                ))}
                            </select>
                            <span className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-[#748279]">
                                ↕
                            </span>
                        </label>
                    </div>

                    {filterPanelOpen && (
                        <div className="mt-4 hidden grid-cols-1 gap-6 border-t border-[#edf0eb] pt-4 lg:grid sm:grid-cols-2">
                            <div>
                                <h2 className="mb-3 text-sm font-semibold text-[#314638]">
                                    Price range (RM)
                                </h2>
                                <div className="flex items-center gap-3">
                                    <input
                                        type="number"
                                        min="0"
                                        value={priceRange[0]}
                                        onChange={(event) =>
                                            handlePriceInputChange(
                                                0,
                                                event.target.value,
                                            )
                                        }
                                        aria-label="Minimum price"
                                        className="w-full rounded-lg border border-[#dfe7dd] px-3 py-2 text-sm"
                                    />
                                    <span className="text-sm text-[#87938a]">
                                        to
                                    </span>
                                    <input
                                        type="number"
                                        min="0"
                                        value={priceRange[1]}
                                        onChange={(event) =>
                                            handlePriceInputChange(
                                                1,
                                                event.target.value,
                                            )
                                        }
                                        aria-label="Maximum price"
                                        className="w-full rounded-lg border border-[#dfe7dd] px-3 py-2 text-sm"
                                    />
                                </div>
                            </div>
                            <div>
                                <h2 className="mb-3 text-sm font-semibold text-[#314638]">
                                    Condition
                                </h2>
                                <div className="flex flex-wrap gap-2">
                                    {conditionOptions.map((condition) => {
                                        const selected =
                                            selectedConditions.includes(
                                                condition,
                                            );
                                        return (
                                            <button
                                                type="button"
                                                key={condition}
                                                onClick={() =>
                                                    toggleCondition(condition)
                                                }
                                                aria-pressed={selected}
                                                className={`rounded-full px-3 py-1.5 text-sm transition ${
                                                    selected
                                                        ? "bg-[#315e45] text-white"
                                                        : "bg-[#f3f6f1] text-[#526257] hover:bg-[#e8eee6]"
                                                }`}
                                            >
                                                {condition}
                                            </button>
                                        );
                                    })}
                                </div>
                            </div>
                        </div>
                    )}
                </section>

                {(selectedCategories.length > 0 ||
                    selectedConditions.length > 0 ||
                    priceRange[0] !== 0 ||
                    priceRange[1] !== "") && (
                    <div className="mb-5 flex flex-wrap items-center gap-2">
                        {selectedCategories.map((category) => (
                            <button
                                type="button"
                                key={category}
                                onClick={() => toggleCategory(category)}
                                className="inline-flex items-center gap-1.5 rounded-full bg-[#e8f0e7] px-3 py-1.5 text-xs font-medium text-[#315e45]"
                            >
                                {category}
                                <X className="h-3 w-3" />
                            </button>
                        ))}
                        {selectedConditions.map((condition) => (
                            <button
                                type="button"
                                key={condition}
                                onClick={() => toggleCondition(condition)}
                                className="inline-flex items-center gap-1.5 rounded-full bg-[#e8f0e7] px-3 py-1.5 text-xs font-medium text-[#315e45]"
                            >
                                {condition}
                                <X className="h-3 w-3" />
                            </button>
                        ))}
                        {(priceRange[0] !== 0 || priceRange[1] !== "") && (
                            <span className="rounded-full bg-[#e8f0e7] px-3 py-1.5 text-xs font-medium text-[#315e45]">
                                RM {priceRange[0]} –{" "}
                                {priceRange[1] || "no max"}
                            </span>
                        )}
                        <button
                            type="button"
                            onClick={resetFilters}
                            className="px-2 py-1 text-xs font-semibold text-[#64756a] underline underline-offset-2"
                        >
                            Clear filters
                        </button>
                    </div>
                )}

                <div className="mb-4 flex items-end justify-between gap-3">
                    <div>
                        <h2 className="text-lg font-semibold text-[#2c3f32]">
                            {searchQuery.trim()
                                ? `Results for “${searchQuery.trim()}”`
                                : "Recently loved"}
                        </h2>
                        <p className="mt-1 text-sm text-[#78847b]">
                            {products.length.toLocaleString()} of{" "}
                            {totalProducts.toLocaleString()} items
                        </p>
                    </div>
                    {loading && products.length > 0 && (
                        <span className="text-xs font-medium text-[#718078]">
                            Updating results…
                        </span>
                    )}
                </div>

                {loading && products.length === 0 ? (
                    <div
                        className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-4"
                        aria-label="Loading products"
                    >
                        {Array.from({ length: 8 }).map((_, index) => (
                            <div
                                key={index}
                                className="aspect-[3/4] animate-pulse rounded-2xl bg-[#e8ece6]"
                            />
                        ))}
                    </div>
                ) : error && products.length === 0 ? (
                    <div className="rounded-2xl border border-[#e3e9e1] bg-white px-6 py-14 text-center">
                        <p className="font-medium text-[#34483a]">
                            We couldn’t load the products.
                        </p>
                        <p className="mt-2 text-sm text-[#78847b]">{error}</p>
                        <button
                            type="button"
                            onClick={() => fetchProducts(1)}
                            className="mt-5 rounded-xl bg-[#315e45] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#284e39]"
                        >
                            Try again
                        </button>
                    </div>
                ) : products.length > 0 ? (
                    <>
                        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-4">
                            {products.map((product) => (
                                <ProductCard
                                    key={product.product_id}
                                    product={product}
                                    selected_variant={null}
                                />
                            ))}
                        </div>

                        {error && (
                            <p className="mt-5 text-center text-sm text-red-700">
                                {error}
                            </p>
                        )}

                        {hasMore && (
                            <div
                                ref={sentinelRef}
                                className="flex min-h-24 flex-col items-center justify-center gap-3 py-8"
                            >
                                {loadingMore ? (
                                    <div
                                        className="h-7 w-7 animate-spin rounded-full border-2 border-[#d8e2d6] border-t-[#315e45]"
                                        role="status"
                                        aria-label="Loading more products"
                                    />
                                ) : (
                                    <>
                                        <p className="text-sm text-[#78847b]">
                                            Keep scrolling to discover more
                                        </p>
                                        <button
                                            type="button"
                                            onClick={() =>
                                                fetchProducts(currentPage + 1)
                                            }
                                            className="rounded-xl border border-[#dfe7dd] bg-white px-5 py-2.5 text-sm font-semibold text-[#385a43] transition hover:bg-[#f4f7f2]"
                                        >
                                            Load more
                                        </button>
                                    </>
                                )}
                            </div>
                        )}
                    </>
                ) : (
                    <div className="rounded-2xl border border-[#e3e9e1] bg-white px-6 py-16 text-center">
                        <Search className="mx-auto h-10 w-10 text-[#a2aea3]" />
                        <h3 className="mt-4 text-lg font-semibold text-[#34483a]">
                            No finds this time
                        </h3>
                        <p className="mt-2 text-sm text-[#78847b]">
                            Try another search or clear a few filters.
                        </p>
                        <button
                            type="button"
                            onClick={resetFilters}
                            className="mt-5 rounded-xl bg-[#315e45] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#284e39]"
                        >
                            Clear filters
                        </button>
                    </div>
                )}

                {!hasMore && products.length > 0 && (
                    <p className="py-10 text-center text-sm text-[#78847b]">
                        You’re all caught up — that’s everything for now.
                    </p>
                )}
            </main>

            {mobileFiltersOpen && (
                <MobileFilterModal
                    applyFilters={() => setMobileFiltersOpen(false)}
                    handlePriceInputChange={handlePriceInputChange}
                    list_categoryItem={list_categoryItem}
                    priceRange={priceRange}
                    resetFilters={resetFilters}
                    selectedCategories={selectedCategories}
                    selectedConditions={selectedConditions}
                    setMobileFiltersOpen={setMobileFiltersOpen}
                    toggleCategory={toggleCategory}
                    toggleCondition={toggleCondition}
                />
            )}

            <Footer />
        </div>
    );
}
