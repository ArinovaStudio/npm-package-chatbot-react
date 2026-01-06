import type { Product } from "../types/chat";

interface ProductCardProps {
    product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
    return (
        <div className=" border border-black/10 dark:bg-black/40 rounded-2xl shadow-lg p-3 space-y-3">
            {/* Image */}
            <div className="w-full h-40 rounded-xl overflow-hidden">
                <img
                    src={product.imgURL}
                    alt={product.product_title}
                    className="w-full h-full object-cover"
                />
            </div>

            {/* Title */}
            <h3 className="text-sm font-semibold leading-tight">
                {product.product_title}
            </h3>

            {/* Description */}
            <p className="text-xs text-gray-600 dark:text-gray-300 line-clamp-3">
                {product.long_description}
            </p>

            {/* Price */}
            <div className="flex items-center gap-2 text-sm">
                <span className="font-bold text-green-600">
                    ₹{product.price_current}
                </span>

                <span className="text-gray-400 line-through">
                    ₹{product.price_original}
                </span>

                <span className="text-red-500 font-medium">
                    {product.discount_percent}% OFF
                </span>
            </div>

            {/* CTA (optional) */}
            <button
                className="
                    w-full mt-1 py-2 rounded-xl text-sm font-medium
                    bg-blue-500 hover:bg-blue-600 text-white
                    transition
                "
            >
                <a href={product.URL} target="_blank">View Product</a>
            </button>
        </div>
    );
}
