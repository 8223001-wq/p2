import React from 'react'
import "../styles/About.css";
import BannerImage from "../assets/SecondTypes.jpeg";
const About = () => {

  return (
    <div className="about" style={{ backgroundImage: `url(${BannerImage})` }}>
      <h4><b> Welcome to Zeinab Flower Shop & Boutique</b></h4>
      <h2 style={{textAlign:'left', marginLeft:'200px', marginRight:'200px'}}> 
        where we turn nature's most beautiful creations into unforgettable moments. 
        Located in the heart of Beirut, Lebanon, our boutique specializes in premium, 
        hand-picked floral arrangements tailored for every occasion. 
        Our diverse product selection features everything from timeless Red Roses representing love,
         to elegant White and Peach Roses symbolizing purity and grace. We also offer vibrant, cloud-like Hydrangeas, 
         cheerful Sunflowers, and exotic orchids, ensuring a perfect match for birthdays, weddings, anniversaries, 
         or simple everyday gestures. Each arrangement is carefully crafted by our passionate team and comes with custom-designed, 
         numbered flower cards to add a deeply personal touch to your gifts. 
        At Zeinab Flower Shop, we don't just sell bouquets—we design elegance and help your special moments bloom.
      </h2>
    </div>
  )
}

export default About
