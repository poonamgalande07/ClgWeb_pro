
// export default Picture
import React from 'react'
import './Picture.css'
import flags from '../../assets/flags.jpg'
import lab1 from '../../assets/lab1.jpg'
import labrary from '../../assets/labrary.jpg'
import classroom1 from '../../assets/classroom1.jpg'
import class2 from '../../assets/class2.jpg'
 import auditorium from '../../assets/auditorium.jpg'
 
const Picture = () => {
  return (
    <div>
        <div className="heading">
            <h1>college Campus images</h1>
        </div>

        <div className="parent">
           
            <div className="child">
                <img src={flags} alt="" />
                <div className="con_text">
                    <h1>flags Image</h1>
                    <p>Lorem ipsum dolor sit.
                    </p>
                </div>
            </div>
            <div className="childd">
                <img src={lab1} alt=""  />
                <div className="con_text">
                    <h1>Computerlab Image</h1>
                    <p>Lorem ipsum dolor sit.
                    </p>
                </div>
            </div>

            <div className="childd">
             <img src={labrary} alt="" />
             <div className="con_text">
                    <h1>labrary Image</h1>
                    <p>Lorem ipsum dolor sit.
                    </p>
                </div>
            </div>
            <div className="child">
                <img src={auditorium} alt="" />
                <div className="con_text">
                    <h1>auditorium Image</h1>
                    <p>Lorem ipsum dolor sit.
                    </p>
                </div>
            </div>
           
            <div className="child">
                <img src={class2} alt=""  />
                <div className="con_text">
                    <h1>Class Image</h1>
                    <p>Lorem ipsum dolor sit.
                    </p>
                </div>
            </div>
            <div className="childd">
                <img src={classroom1} alt="" />
                <div className="con_text">
                    <h1>classroom Image</h1>
                    <p>Lorem ipsum dolor sit.
                    </p>
                </div>
            </div>    
            
            
        </div>
       
    </div>
  )
}

export default Picture