import React from 'react';
import './result.css';

const Result = () => {
  const students = [
    {
      image: 'https://www.shutterstock.com/image-photo/young-brunette-businesswoman-student-girl-260nw-488205880.jpg',
      name: 'Namle Sneha Sudhir',
      cgpa: 9.2,
      year:2010
    },
    {
      image: 'https://www.shutterstock.com/image-photo/young-brunette-businesswoman-student-girl-260nw-488205880.jpg',
      name: 'Manekar Prasad',
      cgpa: 9,
      year:2011
    },
    {
        image: 'https://www.shutterstock.com/image-photo/young-brunette-businesswoman-student-girl-260nw-488205880.jpg',
        name: 'kadam Rajshri',
        cgpa: 8.99,
        year:2012
      },
      {
        image: 'https://www.shutterstock.com/image-photo/young-brunette-businesswoman-student-girl-260nw-488205880.jpg',
        name: 'Khandare Vishaldip',
        cgpa: 8.33,
        year:2013
      },
      {
        image: 'https://www.shutterstock.com/image-photo/young-brunette-businesswoman-student-girl-260nw-488205880.jpg',
        name: 'Bhusawale Sambhaji',
        cgpa: 9,
        year:2014
      },
      {
        image: 'https://www.shutterstock.com/image-photo/young-brunette-businesswoman-student-girl-260nw-488205880.jpg',
        name: 'Dalvi Shital',
        cgpa: 9.6,
        year:2015
      }, 
      {
        image: 'https://www.shutterstock.com/image-photo/young-brunette-businesswoman-student-girl-260nw-488205880.jpg',
        name: 'Garude Vanita ',
        cgpa: 8.99,
        year:2016
      },
      {
        image: 'https://www.shutterstock.com/image-photo/young-brunette-businesswoman-student-girl-260nw-488205880.jpg',
        name: 'Khokale Sujata',
        cgpa: 9.7,
        year:2017
      },
      {
        image: 'https://www.shutterstock.com/image-photo/young-brunette-businesswoman-student-girl-260nw-488205880.jpg',
        name: 'Khokale Sujata',
        cgpa: 8.88,
        year:2018
      },
      {
        image: 'https://www.shutterstock.com/image-photo/young-brunette-businesswoman-student-girl-260nw-488205880.jpg',
        name: 'Kulkarni Shital',
        cgpa: 9,
        year:2019
      },
      {
        image: 'https://www.shutterstock.com/image-photo/young-brunette-businesswoman-student-girl-260nw-488205880.jpg',
        name: 'Bhosale Govind',
        cgpa: 9.13,
        year:2020
      },
  ];

  return (
    <>
   <div className="wallpaper-container">
   <div className="text">
           <h1></h1>
           {/* <div className="button">
            <div className="Home">Home</div>
            <div className="line"></div>
            <div className="Aboutus">Result</div>
           </div> */}
           
        </div>
        </div>
  
   <div className="heading">
   <h1> College Topper List</h1>
   </div>
    <div className="mark-container">
      
      <table className="result-table">
        <thead>
          <tr>
            <th>Student Image</th>
            <th>Student Name</th>
            <th>Marks (CGPA)</th>
            <th>year</th>
          </tr>
        </thead>
        <tbody>
          {students.map((student, index) => (
            <tr key={index}>
              <td className="student-image">
                <img src={student.image} alt={student.name} />
              </td>
              <td className="student-name">{student.name}</td>
              <td className="mark-cgpa">{student.cgpa}</td>
              <td className='year'>{student.year}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
    </>
  );
};

export default Result;
