import { useState } from "react";
import products from "../data/products";
import ProductCard from "./product-card";


    const processors = products.filter(product => product.category === "cpu")
    const gpu = products.filter(product => product.category === "gpu")
    const motherboards = products.filter(product => product.category === "motherboards")
    const memory = products.filter(product => product.category === "memory")
    const storage = products.filter(product => product.category === "storage")
    const psu = products.filter(product => product.category === "psu")
    const cooling = products.filter(product => product.category === "cooling")

    function ProductList(){
        const [category, setCategory] = useState("all")

       
        return(
         <div className="product-list">
            <h1>Discover our catalog</h1>
            <div>
            <button onClick={() => setCategory("all")}>All</button>
            <button onClick={() => setCategory("processors")}>Processors</button>
            <button onClick={() => setCategory("gpu")}>Graphics cards</button>
            <button onClick={() => setCategory("motherboards")}>Motherboards</button>
            <button onClick={() => setCategory("memory")}>RAM Memory</button>
            <button onClick={() => setCategory("storage")}>SSD Storage</button>
            <button onClick={() => setCategory("psu")}>Power Supply</button>
            <button onClick={() => setCategory("cooling")}>Cooling</button>
        </div>
            
            {(category === "all" || category === "processors") && (
                <div className="cpu">
                    <h2>Processors</h2>
                    {processors.map(item => (
                        <ProductCard key={item.id} product={item}/>
                    ))}
                </div>
                )}
                
                {(category === "all" || category === "gpu") && (
                <div className="gpu">
                    <h2>Graphic cards</h2>
                    {gpu.map(item => (
                        <ProductCard key={item.id} product={item}/>
                    ))}
                </div>
                )}

                {(category === "all" || category === "motherboards") && (
                <div className="mother">
                    <h2>Motherboards</h2>
                    {motherboards.map(item => (
                        <ProductCard key={item.id} product={item}/>
                    ))}
                </div>
                )}
                
                {(category === "all" || category === "memory") && (
                <div className="memory">
                    <h2>RAM Memory</h2>
                    {memory.map(item => (
                        <ProductCard key={item.id} product={item}/>
                    ))}
                </div>
                )}

                {(category === "all" || category === "storage") && (
                <div className="storage">
                    <h2>SSD Storage</h2>
                    {storage.map(item => (
                        <ProductCard key={item.id} product={item}/>
                    ))}
                </div>
                )}

                {(category === "all" || category === "psu") && (
                <div className="psu">
                    <h2>Power supply</h2>
                    {psu.map(item => (
                        <ProductCard key={item.id} product={item}/>
                    ))}
                </div>
                )}

                {(category === "all" || category === "cooling") && (
                <div className="cooling">
                    <h2>CPU Coolers</h2>
                    {cooling.map(item => (
                        <ProductCard key={item.id} product={item}/>
                    ))}
                </div>
                )}
        </div>
        )
    }



export default ProductList
