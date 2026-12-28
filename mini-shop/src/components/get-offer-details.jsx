import { useContext, useState } from "react";
import {useParams } from "react-router-dom";
import specialOffers from "../data/special-offers";
import { CartContext } from "../context/cart-context";
import { Navigate, useNavigate } from "react-router-dom";

function GetOfferDetails() {
    const { id } = useParams();
    const navigate = useNavigate()
    const offer = specialOffers.find((item) => item.id === Number(id));
    const similarProducts = specialOffers.filter(item => item.type === offer.type && item.id !== offer.id)
    const { addToCart } = useContext(CartContext);
    const [added, setAdded] = useState(false)

    const handleAdding = (item) => {
        addToCart(item)
        setAdded(true)
        setTimeout(() => setAdded(false), 1800)
    }

    if (!offer) {
        return (
            <div>
                return <Navigate to="*" replace />;
            </div>
        );
    }

    return (
        <div >
            <div className="details">
            <h2>{offer.name}</h2>
            <img src={offer.image} alt={offer.name} />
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
            <button className={`addToCart ${added ? "added" : ""}`} onClick={() => handleAdding(offer)}>
                {added ? "✓ Added successfully!" : `Add to cart for ${offer.price}€`}
            </button>
            </div>
            <div className="similar">
            <h2>Products that may interest you</h2>
            <div className="similarProducts" >
                {similarProducts.map(item => (
                    <div className="similarCard" key={item.id} onClick={() => navigate(`/offer/${item.id}`)} >
                         

                        <h2>{item.name}</h2>
                        <img src={item.image} alt="similar product" />
                        <del>{item.oldPrice}€</del> <strong style={{color:"red"}}>{item.price}€</strong> ({item.discount}% off)
                    </div>
                ))}
            </div>
        </div>

        </div>
    );
}

export default GetOfferDetails;

