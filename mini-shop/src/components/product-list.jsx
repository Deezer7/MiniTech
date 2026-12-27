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
            <div className="catalog">
         
            <h1>Discover our catalog</h1>
            <div className="filterButs">
            <button className={category === "all" ? "active" : ""} onClick={() => setCategory("all")}>All</button>
            <button className={category === "processors" ? "active" : ""}  onClick={() => setCategory("processors")}>Processors</button>
            <button className={category === "gpu" ? "active" : ""}  onClick={() => setCategory("gpu")}>Graphics cards</button>
            <button className={category === "motherboards" ? "active" : ""}  onClick={() => setCategory("motherboards")}>Motherboards</button>
            <button className={category === "memory" ? "active" : ""}  onClick={() => setCategory("memory")}>RAM Memory</button>
            <button className={category === "storage" ? "active" : ""}  onClick={() => setCategory("storage")}>SSD Storage</button>
            <button className={category === "psu" ? "active" : ""}  onClick={() => setCategory("psu")}>Power Supply</button>
            <button className={category === "cooling" ? "active" : ""}  onClick={() => setCategory("cooling")}>Cooling</button>
        </div>
            <div className="product-list">
            {(category === "all" || category === "processors") && (
                
                <div>
                <h2>Processors</h2>
                <div className="cpu">
                    {processors.map(item => (
                        <ProductCard key={item.id} product={item}/>
                    ))}
                    </div>    
                </div>
                )}
                
                {(category === "all" || category === "gpu") && (
                <div>
                    <h2>Graphic cards</h2>
                    <div className="gpu">
                        {gpu.map(item => (
                            <ProductCard key={item.id} product={item}/>
                        ))}
                    </div>
                </div>
                )}

                {(category === "all" || category === "motherboards") && (
                <div>
                    <h2>Motherboards</h2>
                    <div className="mother">
                        {motherboards.map(item => (
                            <ProductCard key={item.id} product={item}/>
                        ))}
                    </div>
                </div>
                )}
                
                {(category === "all" || category === "memory") && (
                <div>
                    <h2>RAM Memory</h2>
                    <div className="memory">
                        {memory.map(item => (
                            <ProductCard key={item.id} product={item}/>
                        ))}
                    </div>
                </div>
                )}

                {(category === "all" || category === "storage") && (
                <div>
                    <h2>SSD Storage</h2>
                    <div className="storage">
                        {storage.map(item => (
                            <ProductCard key={item.id} product={item}/>
                        ))}
                    </div>
                </div>
                )}

                {(category === "all" || category === "psu") && (
                <div>
                    <h2>Power supply</h2>
                    <div className="psu">
                        {psu.map(item => (
                            <ProductCard key={item.id} product={item}/>
                        ))}
                    </div>
                </div>
                )}

                {(category === "all" || category === "cooling") && (
                <div>
                    <h2>CPU Coolers</h2>
                    <div className="cooling">
                        {cooling.map(item => (
                            <ProductCard key={item.id} product={item}/>
                        ))}
                    </div>
                </div>
                )}
        </div>
        </div>
        )
    }



export default ProductList
