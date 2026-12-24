import { useContext } from "react";
import { CartContext } from "../context/cart-context";

function CartList() {
    const { cart, addToCart, reduceQuantity, removeFromCart } = useContext(CartContext)

    return (
        <ul>
            {cart.map((product) => (
                <li key={product.id}>
                    
                    <h2>{product.name}</h2>
                    <img src={product.image} alt={product.name} width="80" />
                    <p>Unit price: {product.price.toFixed(2)} €</p>
                    <p>Quantity: {product.quantity}</p>
                    <p>Subtotal: {(product.price * product.quantity).toFixed(2)} €</p>
                    <button type="button" onClick={() => reduceQuantity(product)}>
                        -
                    </button>
                    <button type="button" onClick={() => addToCart(product)}>
                        +
                    </button>
                    <button type="button" onClick={() => removeFromCart(product)}>
                        Remove
                    </button>
                </li>
            ))}
        </ul>
    );
}

export default CartList
