import React from 'react';
import './nonTeachingstaff.css';
import sir2 from '../../assets/sir2.jpg'
import jadhavsir from '../../assets/jamgesir.jpg'
import sir from '../../assets/sir.jpg'
import bhosalemam from '../../assets/bhosalemam.jpg'
import routsir from '../../assets/rautsir.jpg'

const stafff = [
  {
    id: 1,
    img:jadhavsir,  // Corrected path for local image
    Name: "Mr. Jamge Jagan",
    work: "O.S",
  },
  {
    id: 2,
    img: bhosalemam,
    Name: "Ms.Bhosle Mam",
    work: "Librarian",
  },
  {
    id: 3,
    img: sir,
    Name: "Mr.kshirsagar Deepik",
    work: "Clark",
  },
  {
    id: 4,
    img: routsir,
    Name: "Rout Pradip",
    work: "Lab Assistant",
  },
  {
    id: 5,
    img: "https://images.pexels.com/photos/2379005/pexels-photo-2379005.jpeg?auto=compress&cs=tinysrgb&dpr=1&w=500",
    Name: "Mr. Panchal Pavan",
    work: "Lab Assistant",
  },
  {
    id: 6,
    img: sir2,
    Name: "Mr. Rout Vijay",
    work: "Lab Attendant",
  },
];

const NonTeachingStaff = () => {
  return (
    <>
      <div className="main_staff">
        {/* <div className="button">
          <div className="Home">Home</div>
          <div className="line"></div>
          <div className="Aboutus">NonTeachingStaff</div>
        </div> */}
      </div>
      <h1>Our  NonTeachingStaff</h1>
      <div className="main_non">
        {stafff.map((item) => (
          <div className="boxes" key={item.id}>
            <div className="box_imgg">
              <img src={item.img} alt={item.Name} /> {/* Alt text for accessibility */}
            </div>

            <div className="information_box">
              <div className="informa_tion">
                <div className="n_am">Name:</div>
                <div className="staff_nam">{item.Name}</div>
              </div>

              <div className="informa_tion">
                <div className="n_am">Work:</div>
                <div className="stf_workk">{item.work}</div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </>
  );
};

export default NonTeachingStaff;
