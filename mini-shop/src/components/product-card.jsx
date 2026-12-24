import { useContext } from "react"
import { CartContext } from "../context/cart-context"
import { useNavigate } from "react-router-dom"

function ProductCard({product}){
    const { addToCart } = useContext(CartContext)
    const navigate = useNavigate()
    return(
        <div className="card">
            <div className="head">
            <h3>{product.name}</h3>
            <h3 className="brand">{product.brand}</h3>
        </div>
        <div className="addictional-info">
            <img src={product.image} alt={product.name} />
            <p className="desc">{product.description}</p>
        </div>
            <h3 className="price">{product.price} €</h3>

            <div className="buts">
                <button onClick={() => addToCart(product)}> + Add to cart</button>
                <button onClick={() => navigate(`/product/${product.id}`) }>Discover more</button>
            </div>
            
        </div>
    )
}

export default ProductCard
