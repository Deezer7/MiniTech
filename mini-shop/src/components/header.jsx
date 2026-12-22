import logo from "../assets/logo.png"
import {NavLink} from "react-router-dom"
import "../style/header.css"

function Header(){
    return(
        <header>
            <div className="logo">
                <img style={{width:"200px", height:"60px", objectFit:"contain"}}  src={logo} alt="logo"/>
                
            </div>
            <nav className="nav">
                <NavLink to= "/">Home</NavLink>
                <NavLink to = "/catalog">Catalog</NavLink>
                <NavLink to = "/about">About</NavLink>
                <NavLink to = "/cart">Cart</NavLink>
            </nav>
        </header>
    )
}

export default Header