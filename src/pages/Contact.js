import React from 'react'
import BannerImage from "../assets/ThirdTypes.jpeg";
import "../styles/Contact.css";
const Contact = () => {
  return (
    <div className="contact" style={{ backgroundImage: `url(${BannerImage})` }}>
        <h1> 
          Contact us: <a href='https://liu.edu.lb'>822300213@students.liu.edu.lb</a>  
        </h1>
    </div>
  )
}

export default Contact
