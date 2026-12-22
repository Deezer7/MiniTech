

function ProductCard({product}){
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
        
        </div>
    )
}

export default ProductCard