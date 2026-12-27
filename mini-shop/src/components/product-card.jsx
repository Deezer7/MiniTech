import { useContext, useState } from "react"
import { CartContext } from "../context/cart-context"
import { useNavigate } from "react-router-dom"

function ProductCard({product}){
    const { addToCart } = useContext(CartContext)
    const navigate = useNavigate()
    const [added, setAdded] = useState(false)

    const handleAdding = (item) => {
        addToCart(item)
        setAdded(true)
        setTimeout(() => setAdded(false), 1800)
    }
    return(
        <div className="card">
            <div className="head">
            <h2>{product.name}</h2>
            <h3 className="brand">{product.brand}</h3>
        </div>
        <div className="addictional-info">
            <img src={product.image} alt={product.name} />
            <p className="desc">{product.description}</p>
        </div>
            <h3 className="price">{product.price} €</h3>

            <div className="buts">
                <button className={`addToCart ${added ? "added" : ""}`} onClick={() => handleAdding(product)}>
                    {added ? "✓ Added successfully!" : "+ Add to cart"}
                </button>
                <button className="discoverMore" onClick={() => navigate(`/product/${product.id}`) }>Discover more</button>
            </div>
            
        </div>
    )
}

export default ProductCard
