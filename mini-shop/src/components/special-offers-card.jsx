import { useContext, useState } from "react";
import specialOffers from "../data/special-offers";
import { CartContext } from "../context/cart-context";
import { useNavigate } from "react-router-dom";


function SpecialOffers({ type }){

    const pc = specialOffers.filter(item => (item.type === "pc")) 
    const bundle = specialOffers.filter(item => (item.type === "bundle"))

    const { addToCart } = useContext(CartContext)
    const navigate = useNavigate()

    const [addedItems, setAddedItems] = useState({})

    const handleAdding = (item) => {
        addToCart(item)
        setAddedItems(previous => ({ ...previous, [item.id]: true }))

        setTimeout(() => {
            setAddedItems(previous => ({ ...previous, [item.id]: false }))
        }, 1800)
    }


    return(
        <div>
        {(type === "pc") && (
            <div className="pcCard">
                {pc.map(item => (
                    <div className="pc" key={item.id}>
                        <h2>{item.name}</h2>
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
                        <div className="buts">
                        <button className={`addToCart ${addedItems[item.id] ? "added" : "" }`} onClick={() => handleAdding(item)}> {addedItems[item.id] ? "✓ Added succesfully!" : "+ Add to cart"} </button>
                        <button className="discoverMore" onClick={() => navigate(`/offer/${item.id}`)}>Discover more</button>
                        </div>

                    </div>
                ))}
            </div>
        )}
        
        {(type === "bundle") && (
            <div className="bundleCard">
                {bundle.map(item => (
                    <div className="bundle" key={item.id}>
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
                       <button className={`addToCart ${addedItems[item.id] ? "added" : "" }`} onClick={() => handleAdding(item)}> {addedItems[item.id] ? "✓ Added succesfully!" : "+ Add to cart"} </button>
                        <button className="discoverMore" onClick={() => navigate(`/offer/${item.id}`)}>Discover more</button>
                    </div>
                ))}
            </div>
        )}
        
        </div>
    )
}

export default SpecialOffers
