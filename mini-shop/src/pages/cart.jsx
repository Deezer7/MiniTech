import { useContext } from "react";
import CartList from "../components/cart-list";
import { CartContext } from "../context/cart-context";
import "../style/cart.css"
import { NavLink } from "react-router-dom"

const formatPrice = (price) =>
    new Intl.NumberFormat("en-IE", { style: "currency", currency: "EUR" }).format(price);

export default function Cart() {
    const { cart } = useContext(CartContext);
    const itemCount = cart.reduce((total, product) => total + product.quantity, 0);
    const total = cart.reduce((sum, product) => sum + product.price * product.quantity, 0);

    return (
        <div className="cart">
            <h1>Shopping cart</h1>

            {cart.length === 0 ? (
                <p className="empty">Your cart is empty. Add something from our <NavLink to="/catalog">catalog</NavLink>! </p>
            ) : (
                <>
                    <CartList />
                    <div>
                        <p>Items: {itemCount}</p>
                        <p>Total: {formatPrice(total)}</p>
                    </div>
                </>
            )}
        </div>
    );
}

