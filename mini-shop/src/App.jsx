import { BrowserRouter, Routes, Route } from "react-router-dom";
import ProductList from "./components/product-list";
import Header from "./components/header";
import Footer from "./components/footer";

function App(){

    return(
        
    <div>
        <BrowserRouter>
            <Header/>
            
            <Routes>
                <Route path="/" element= {<h1>Home page</h1>}  />
                <Route path="/catalog" element= {<ProductList/>}/>
                <Route path="/about" element= {<h1>About page</h1>} />
                <Route path="/cart" element= {<h1>Cart Page</h1>} />
            </Routes>
            <Footer/>
        </BrowserRouter>
        
    </div>
)}

export default App