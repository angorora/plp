import ProductCard from "../../components/product-card/ProductCard";
import type { Product } from "../../types/product"

export default ({ products }: { products: Product[] }) => {
    const onAddToCartHandler = () => {
        console.log("Add to cart clicked");
    }
    return (
        <div className="wrapper">
            <ul className="productList" >
                {products.map((product) => {
                    return (
                    <li key={product.id}>
                        <ProductCard product={product} onAddToCartHandler={onAddToCartHandler} />
                    </li>
                    );
                })}
            </ul>
        </div>
    );
}