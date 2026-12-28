import { Navigate,useNavigate , useParams } from "react-router-dom";
import products from "../data/products";
import { useContext, useState } from "react";
import { CartContext } from "../context/cart-context";

function GetDetails() {
    const { id } = useParams();
    const {addToCart} = useContext(CartContext)
    const [added, setAdded] = useState(false)
    const navigate = useNavigate()
    const product = products.find(
        item => item.id === Number(id)
    );

    if (!product) {
        return <Navigate to="*" replace />;
    }

    const handleAdding = (item) => {
        addToCart(item)
        setAdded(true)
        setTimeout(() => setAdded(false), 1800)
    }

    const similarProducts = products.filter(item => item.category === product.category && item.id !== product.id)

    return (
        <div>
            <div className="details">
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
            <button className={`addToCart ${added ? "added" : ""}`} onClick={() => handleAdding(product)}>
                {added ? "✓ Added successfully!" : `Add to cart for ${product.price}€`}
            </button>
        </div>

        <div className="similar">
            <h2>Products that may interest you</h2>
            <div className="similarProducts" >
                {similarProducts.map(item => (
                    <div className="similarCard" key={item.id} onClick={() => navigate(`/product/${item.id}`)} >
                         

                        <h2>{item.name}</h2>
                        <img src={item.image} alt="similar product" />
                        <h3>{item.price}€</h3>
                    </div>
                ))}
            </div>
        </div>
        </div>
    );
}

export default GetDetails;
