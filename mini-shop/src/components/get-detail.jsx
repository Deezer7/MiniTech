import { Navigate, useParams } from "react-router-dom";
import products from "../data/products";
import { useContext } from "react";
import { CartContext } from "../context/cart-context";

function GetDetails() {
    const { id } = useParams();
    const {addToCart} = useContext(CartContext)
    const product = products.find(
        item => item.id === Number(id)
    );

    if (!product) {
        return <Navigate to="*" replace />;
    }

    return (
        <div>
            <h2>{product.name}</h2>
            <h3>By {product.brand}</h3>
            <img src={product.image} alt="product image" />
            <p>{product.description}</p>
            <p>Specifications: </p>
            <ul>{Object.entries(product.specifications).map(([name, value]) =>  (
                <li key={name}> {name}: {value} </li>
            ))}
            </ul>
            <h3>{product.price}€</h3>
            <button onClick={() => addToCart(product) } >Add to cart for {product.price}€ </button>

        </div>
    );
}

export default GetDetails;