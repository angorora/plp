import { fireEvent, render, screen, logRoles } from '@testing-library/react';
import ProductCard from './ProductCard'

describe("Product Card", () => {
    describe("Rendering Happy Path", () => {
        let addToCart = () => void 0;
        const product = {
            id: 1,
            title: "Fjallraven - Foldsack No. 1 Backpack, Fits 15 Laptops",
            price: 109.95,
            description: "Your perfect pack for everyday use and walks in the forest. Stash your laptop (up to 15 inches) in the padded sleeve, your everyday",
            category: "men's clothing",
            image: "https://equalexperts.github.io/frontend-take-home-test-data/img/81fPKd-2AYL._AC_SL1500_t.png",
            rating: {
                rate: 3.9,
                count: 120
            }
        }

        let container: HTMLElement;
        beforeEach(() => {
            container = render(<ProductCard product={product} onAddToCartHandler={addToCart} />).container;
        })

        it("should have happended first", () => {

            expect(container).toBeTruthy()
        })

        it("should display an image", () => {

            expect(screen.getByRole('img')).toBeInTheDocument();
        })

        it("should display a product name", () => {
            expect(screen.getByText("Fjallraven", { exact: false })).toBeInTheDocument()
        })

        it("should display price", () => {
            expect(screen.getByText("109", { exact: false })).toBeInTheDocument()
        })

        it("should display a description", () => {
            expect(screen.getByText(/^Your perfect pack for everyday use/)).toBeInTheDocument();
        })


    })

    describe("Rendering Unhappy Path", () => {
        it("should display the alt text when the image is broken", () => {
            let card: HTMLElement
            let addToCart: () => void;
            beforeEach(() => {
                const product = {
                    id: 1,
                    title: "Fjallraven - Foldsack No. 1 Backpack, Fits 15 Laptops",
                    price: 109.95,
                    description: "Your perfect pack for everyday use and walks in the forest. Stash your laptop (up to 15 inches) in the padded sleeve, your everyday",
                    category: "men's clothing",
                    image: "https://equalexperts.github.io/frontend-take-home-test-data/img/81fPKd-2AYL._AC_SL1500_t.png",
                    rating: {
                        rate: 3.9,
                        count: 120
                    }
                }
                addToCart = vi.fn(() => void 0);
                render(<ProductCard product={product} onAddToCartHandler={addToCart} />)
                fireEvent.error(screen.getByRole('img'));
                expect(screen.getByRole('img')).toHaveAttribute('src', './assets/image-not-found.png');
            })
        })
    })
    
    describe("The Cart button", () => {
        let card: HTMLElement
        let addToCart: () => void;
        beforeEach(() => {
            const product = {
                id: 1,
                title: "Fjallraven - Foldsack No. 1 Backpack, Fits 15 Laptops",
                price: 109.95,
                description: "Your perfect pack for everyday use and walks in the forest. Stash your laptop (up to 15 inches) in the padded sleeve, your everyday",
                category: "men's clothing",
                image: "https://equalexperts.github.io/frontend-take-home-test-data/img/81fPKd-2AYL._AC_SL1500_t.png",
                rating: {
                    rate: 3.9,
                    count: 120
                }
            }
            addToCart = vi.fn(() => void 0);
            const { container } = render(<ProductCard product={product} onAddToCartHandler={addToCart} />)
            card = container;
        })

        it("should be present", () => {
            logRoles(card);
            expect(screen.getByRole('button', { name: "Add To Cart" })).toBeInTheDocument()
        })

        it("should call addToCart()", () => {
            fireEvent.click(screen.getByRole('button', { name: "Add To Cart" }))
            expect(addToCart).toHaveBeenCalledOnce();
        })
    })
})