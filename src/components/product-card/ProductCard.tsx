import { useState } from "react";
import type { Product } from "../../types/product";

export default ({product, onAddToCartHandler}:{product: Product, onAddToCartHandler: () => void}) => {
    const { image, title, price, description } = product;
    const [imgSrc, setImgSrc] = useState(image);

    return (
        <div className="cardWrappper">
            <img onError={() => {
               setImgSrc('./assets/image-not-found.png');
            }} src={imgSrc} alt={title} role="img" />
            <h1>{title}</h1>
            <p className="price">${price.toFixed(2)}</p>
            <p>{description}</p>
            <p>&#9733; {product.rating.rate} ({product.rating.count})</p>
            <p><button onClick={onAddToCartHandler} role="button">Add To Cart</button></p>
        </div>

    );
}