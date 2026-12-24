import { useContext } from "react";
import specialOffers from "../data/special-offers";
import { CartContext } from "../context/cart-context";

function SpecialOffers({ type }){

    const pc = specialOffers.filter(item => (item.type === "pc")) 
    const bundle = specialOffers.filter(item => (item.type === "bundle"))

    const { addToCart } = useContext(CartContext)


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
                        <h3 style={{textDecoration:"line-through"}}>{item.oldPrice}€</h3>
                        <h3 style={{color:"red"}}>{item.price}€ {item.discount}% Discount!</h3>
                        <button onClick={() => addToCart(item)}> + Add to cart</button>
                        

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
                        <h3 style={{textDecoration:"line-through"}}>{item.oldPrice}€</h3>
                        <h3 style={{color:"red"}}>{item.price}€ {item.discount}% Discount!</h3>
                        <button onClick={() => addToCart(item)}> + Add to cart</button>
                    </div>
                ))}
            </div>
        )}
        
        </div>
    )
}

export default SpecialOffers