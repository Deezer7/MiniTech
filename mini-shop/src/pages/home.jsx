import hero from "../assets/hero.jpeg"
import OffersList from "../components/special-offers-list"
import { NavLink } from "react-router-dom"

function Homepage(){
    return(
        <div>
            <h1>MiniTech – Your PC components, straight to your desktop</h1>
            <div className="special">
                <h2>Discover our special offers</h2>
                <img style={{width:"75%", height:"auto", display:"block", borderRadius:"15px", boxShadow:" 0 4px 16px purple"}} src={hero} alt="hero" />
                
            </div>
            <div className="offers">
                <OffersList/>
            </div>

            Discover our <NavLink to= "/catalog ">Catalog</NavLink>

        </div>
    )
}

export default Homepage