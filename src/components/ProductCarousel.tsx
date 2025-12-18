import Slider from "react-slick";
import ProductCard from "./productCard";
import type { Product } from "../types/chat";

interface ProductCarouselProps {
    products: Product[];
}

export default function ProductCarousel({ products }: ProductCarouselProps) {

    const settings = {
        dots: true,
        infinite: false,
        speed: 300,
        slidesToShow: 1,
        slidesToScroll: 1,
        swipeToSlide: true,
        arrows: false,
        centerMode: false,
        centerPadding: "0px",
    };

    return (
        <div className="relative w-full">
            <Slider {...settings}>
                {products.map((product, idx) => (
                    <div key={idx} className="flex justify-center">
                        <div className="w-full max-w-[85%]">
                            <ProductCard product={product} />
                        </div>
                    </div>
                ))}
            </Slider>
        </div>
    );

}
