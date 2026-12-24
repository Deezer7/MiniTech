import { BrowserRouter, Routes, Route } from "react-router-dom";
import Header from "./components/header";
import Footer from "./components/footer";
import Catalog from "./pages/catalog";
import Homepage from "./pages/home";
import About from "./pages/about";
import ScrollToTop from "./components/scroll-to-top";
import Cart from "./pages/cart";

function App(){

    return(
        
    <div>
        <BrowserRouter>
            <ScrollToTop />
            <Header/>
            
            <Routes>
                <Route path="/" element= {<Homepage/>}  />
                <Route path="/catalog" element= {<Catalog/>}/>
                <Route path="/about" element={<About />} />
                <Route path="/cart" element= {<Cart/>} />
            </Routes>
            <Footer/>
        </BrowserRouter>
        
    </div>
)}

export default App
