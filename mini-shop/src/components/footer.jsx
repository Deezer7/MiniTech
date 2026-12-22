import { NavLink } from "react-router-dom";
import logo from "../assets/logo.png"
import insta from "../assets/insta.svg"
import tiktok from "../assets/tiktok.png"
import X from "../assets/X.svg"
import "../style/footer.css"



function Footer(){
    return(
        <footer>
            <div className="logo">
                <img style={{width:"200px", height:"60px", objectFit:"contain"}}  src={logo} alt="logo"/>
                <p>Your PC components straight to your desktop</p>
                <p>·Copyright © 2026 MiniTech.  <br/> ·All rights reserved.</p>
            </div>
            <nav className="nav">
                <p>Quick Navlinks</p>
                <NavLink to= "/">Home</NavLink>
                <NavLink to = "/catalog">Catalog</NavLink>
                <NavLink to = "/about">About</NavLink>
                <NavLink to = "/cart">Cart</NavLink>
            </nav>
            <div className="socialMedia">
                <p>Follow us</p>
                <a href="https://www.instagram.com" target="blank">
                <img src={insta} alt="Instagram" />
                </a>
                <a href="https://www.tiktok.com" target="blank">
                <img src={tiktok} alt="TikTok" />
                </a>
                <a href="https://x.com" target="blank">
                <img src={X} alt="X" />
                </a>
            </div>
        </footer>
    )
}

export default Footer