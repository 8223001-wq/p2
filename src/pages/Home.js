import React from 'react'
import BannerImage from "../assets/MyShop.jpeg";
import "../styles/Home.css";

const Home = () => {
  return (
    <div className="home" style={{ backgroundImage: `url(${BannerImage})` }}>
      <div className="headerContainer">
        <h1> ZAINAB SHOP </h1>
      </div>
    </div>

  )
}

export default Home
