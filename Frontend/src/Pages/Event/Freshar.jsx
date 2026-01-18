import React from 'react'
import './Freashar.css'
// import dance2 from '../../assets/dance2.jpg'
import pic1 from '../../assets/pic1.jpg'
import pic5 from '../../assets/pic5.png'
import Wall from '../../assets/back.jpg'
import ancoring from '../../assets/ancoring.jpg'
import freshar from '../../assets/fresher.jpg'
import dip from '../../assets/dip.jpg'
import ran1 from '../../assets/ran1.jpg'
import fra2 from '../../assets/fre2.jpg'

const Freshar = () => {
  return (
    <div className="collecting">
          
     <div className="wallpaper-container">
             
     <div className="text">
             
             {/* <div className="button">
            <div className="Home">Home</div>
              <div className="line"></div>
              <div className="Aboutus">Freshars</div>
              </div> */}
              </div>
           </div>
           <div className="heading">
            <h1>Freshar's Photoes</h1>
            
          </div>
          <div className="parent">
             <div className="child1">
              <img src={dip } alt="" />
            
            </div> 
              
             <div className="child">
              <img src={ran1} alt="" />
            </div> 

            <div className="child1">
              <img src={pic5} alt="" />
            </div>
    
            <div className="child">
              <img src={pic1} alt="" />
            </div>
            <div className="child5">
              <img src={freshar} alt="" />
            </div>

            
            <div className="child">
              <img src={fra2} alt="" />
            </div>
          </div>
    
        </div>
    
  )
}

export default Freshar