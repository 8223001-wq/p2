import React from 'react'
import "../styles/Menu.css";
import BannerImage from "../assets/FirstTypes.jpeg";
const menu = () => {
  return (
    <div className="menu" style={{ backgroundImage: `url(${BannerImage})` }}>
        <uL>
         <li> <h1><b>SunFlower:4.00$</b></h1></li>
         <li> <h1><b>Rose:8.00$</b></h1></li>
         <li> <h1><b>Pansy:5.00$</b></h1></li>
         <li> <h1><b>Zinnia:7.00$</b></h1></li>
         <li> <h1><b>Marigol:4.8$</b></h1></li>
         <li> <h1><b>Dahlia:9.00$</b></h1></li>
         <li> <h1><b>Phlox:8.8$</b></h1></li>
         <li> <h1><b>Lilac:6.00$</b></h1></li>
        </uL>
    </div>
  )
}

export default menu