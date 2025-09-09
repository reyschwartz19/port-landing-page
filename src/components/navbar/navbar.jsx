import React from "react";
import navbar from './navbar.css'

const Navbar = () => {
    return (
        <div className="navbar">
            <span className="logo">MyApp</span>
            <div className="navItems"> 
                <a href="#home" className="navLink">Home</a>
                <a href="#about" className="navLink">Projects</a>  
                <a href="#experience" className="navLink">Experience</a>
                <a href="#contact" className="navLink">Contact</a>
            
            </div>
        </div>
    );
};
export default Navbar;