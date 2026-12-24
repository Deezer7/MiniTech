import { useContext } from "react";
import specialOffers from "../data/special-offers";
import { CartContext } from "../context/cart-context";
import { useNavigate } from "react-router-dom";

function SpecialOffers({ type }){

    const pc = specialOffers.filter(item => (item.type === "pc")) 
    const bundle = specialOffers.filter(item => (item.type === "bundle"))

    const { addToCart } = useContext(CartContext)
    const navigate = useNavigate()


    return(
        <div>
        {(type === "pc") && (
            <div className="pcCard">
                {pc.map(item => (
                    <div key={item.id}>
                        <h3>{item.name}</h3>
                        <img src={item.image} alt="image" />
                        <p>{item.description}</p>
                        <p>Components:</p>
                        <ul>{item.components.map((component, index) => (
                            <li key={index}>{component}</li>
                        ))}</ul>
                        <p>
                            <del>{item.oldPrice}€</del>
                            <strong style={{color:"red"}}> {item.price}€!</strong> <strong>({item.discount}% off!)</strong>
                        </p>
                        <button onClick={() => addToCart(item)}> + Add to cart</button>
                        <button onClick={() => navigate(`/offer/${item.id}`)}>Discover more</button>
                        

                    </div>
                ))}
            </div>
        )}
        
        {(type === "bundle") && (
            <div className="bundleCard">
                {bundle.map(item => (
                    <div key={item.id}>
                        <h3>{item.name}</h3>
                        <img src={item.image} alt="image" />
                        <p>{item.description}</p>
                        <p>Discover the bundle:</p>
                        <ul>{item.components.map((component, index) => (
                            <li key={index}> {component} </li>
                        ))}</ul>
                        <p>
                            <del>{item.oldPrice}€</del>
                            <strong style={{color:"red"}}> {item.price}€!</strong> <strong>({item.discount}% off!)</strong>
                        </p>
                        <button onClick={() => addToCart(item)}> + Add to cart</button>
                        <button onClick={() => navigate(`/offer/${item.id}`)}>Discover more</button>
                    </div>
                ))}
            </div>
        )}
        
        </div>
    )
}

export default SpecialOffers
