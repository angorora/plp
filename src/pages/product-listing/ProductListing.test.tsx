import { render, screen } from "@testing-library/react";
import { productListMocks } from "../../tests/test-utils";
import ProductListing from "./ProductListing";

describe("ProductListing", () => {
    it("should display a list of products", () => {
        const products = productListMocks;

        render(<ProductListing products={products} />);
        
        expect(screen. getAllByRole("button", { name: "Add To Cart" })).toHaveLength(products.length);
    });
});