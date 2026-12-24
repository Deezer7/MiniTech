import { useContext } from "react";
import {useParams } from "react-router-dom";
import specialOffers from "../data/special-offers";
import { CartContext } from "../context/cart-context";
import { Navigate } from "react-router-dom";

function GetOfferDetails() {
    const { id } = useParams();
    const offer = specialOffers.find((item) => item.id === Number(id));
    const { addToCart } = useContext(CartContext);

    if (!offer) {
        return (
            <main>
                return <Navigate to="*" replace />;
            </main>
        );
    }

    return (
        <main style={{ padding: "24px" }}>
            <h2>{offer.name}</h2>
            <img src={offer.image} alt={offer.name} style={{ maxWidth: "100%", height: "auto" }} />
            <p>{offer.description}</p>
            <h2>Included components</h2>
            <ul>
                {offer.components.map((component) => (
                    <li key={component}>{component}</li>
                ))}
            </ul>
            <p>
                <del>{offer.oldPrice}€</del> <strong style={{color:"red"}}>{offer.price}€</strong> ({offer.discount}% off)
            </p>
            <button onClick={() => addToCart(offer)}>Add to cart for {offer.price}€</button>
        </main>
    );
}

export default GetOfferDetails;

