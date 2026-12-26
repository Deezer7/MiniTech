import hero from "../assets/hero.jpeg"
import OffersList from "../components/special-offers-list"
import { NavLink } from "react-router-dom"
import "../style/homepage.css"

function Homepage(){
    return(
        <div className="homepage">
            <h1>MiniTech – Your PC components, straight to your desktop</h1>
            <div className="catalog-cta">
                <p>Ready to upgrade your setup?</p>
                <NavLink to="/catalog" className="catalog-cta-link">
                    Discover the catalog <span aria-hidden="true">→</span>
                </NavLink>
            </div>
            <div className="special">
                
                
                <h1>Discover our special offers</h1>
                
            </div>

            <div className="offers">
                <OffersList/>
            </div>

            

        </div>
    )
}

export default Homepage
