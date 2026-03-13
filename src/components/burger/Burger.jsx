import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import "./Burger.scss"

export default function Burger({ isOpen, onClose }) {
      const [user, setUser] = useState(null);
    
    if(isOpen === false){
        return null
    }
    return (
        <nav className={`nav ${isOpen === true ? "active" : ""}`}>
            <Link className='New-rubik' to="/" onClick={onClose}>New Drops <p className='rubik'></p></Link>
            <Link className='link-header' to="/men" onClick={onClose}>Men</Link>
            <Link className='link-header2' to="/women" onClick={onClose}>Women</Link>
            <div className="mobile-only-links">
                <Link className='link-header' to="/searchpage" onClick={onClose}>Search</Link>
                <Link className='link-header' to="/listing" onClick={onClose}>Filters</Link>
                {user ? (
                   <Link className='link-header' to="/profit" onClick={onClose}>My Profile</Link>
                ) : (
                   <Link className='link-header' to="/login" onClick={onClose}>Login / Sign Up</Link>
                )}
            </div>
        </nav>
    )
}
