import { BrowserRouter, Routes, Route } from "react-router-dom";
import Header from "./components/header";
import Footer from "./components/footer";
import Catalog from "./pages/catalog";
import Homepage from "./pages/home";
import About from "./pages/about";
import ScrollToTop from "./components/scroll-to-top";
import Cart from "./pages/cart";
import ProductDetails from "./pages/product-details";
import NotFound from "./pages/not-found";
import OfferDetails from "./pages/offer-details";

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
                <Route path="/product/:id" element= {<ProductDetails/>} />
                <Route path="/offer/:id" element={<OfferDetails />} />
                <Route path="*" element={<NotFound />} />
            </Routes>
            <Footer/>
        </BrowserRouter>
        
    </div>
)}

export default App
