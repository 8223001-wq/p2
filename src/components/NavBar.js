import React from 'react'
import logo from '../assets/logo.jpeg';
import  '../styles/NavBar.css'

import {Link} from 'react-router-dom';

const NavBar = () => {
  return (
    <div className="navbar">
     
        <Link to ="/"> <img src={logo} alt ="not found" /></Link>
        <div className="hiddenLinks">
          <Link to="/"> Home </Link>
          <Link to="/menu"> Menu </Link>
          <Link to="/about"> About </Link>
          <Link to="/contact"> Contact </Link>
          <Link to="/cutomers"> Customer </Link>
        </div>
      
      <div className="rightSide">
        <Link to="/"> Home </Link>
        <Link to="/menu"> Menu </Link>
        <Link to="/about"> About </Link>
        <Link to="/contact"> Contact </Link>
        <Link to="/customers"> Customer </Link>
        
      </div>
    </div>
  )
}

export default NavBar
