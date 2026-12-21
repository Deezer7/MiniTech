import products from "../data/products";
import ProductCard from "./product-card";

function ProductList(){
    return(
        <div>
        <h1>Discover our catalog</h1>

            <div className="list-body">
                {products.map(product => (
                    <ProductCard key={product.id} product={product}/>
                ))}
            </div>
        </div>
    )

}

export default ProductList