import { useContext } from "react";
import CartList from "../components/cart-list";
import { CartContext } from "../context/cart-context";

const formatPrice = (price) =>
    new Intl.NumberFormat("en-IE", { style: "currency", currency: "EUR" }).format(price);

export default function Cart() {
    const { cart } = useContext(CartContext);
    const itemCount = cart.reduce((total, product) => total + product.quantity, 0);
    const total = cart.reduce((sum, product) => sum + product.price * product.quantity, 0);

    return (
        <main>
            <h1>Shopping cart</h1>

            {cart.length === 0 ? (
                <p>Your cart is empty.</p>
            ) : (
                <>
                    <CartList />
                    <section>
                        <p>Items: {itemCount}</p>
                        <p>Total: {formatPrice(total)}</p>
                    </section>
                </>
            )}
        </main>
    );
}

