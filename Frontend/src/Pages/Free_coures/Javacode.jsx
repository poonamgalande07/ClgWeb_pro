
// import React, { useState, useEffect } from 'react';
// import './java.css';
// import { CiUser } from "react-icons/ci";
// import { BiLoaderAlt } from "react-icons/bi";
// import { LiaLanguageSolid } from "react-icons/lia";
// import { BsStopwatch } from "react-icons/bs";
// import { FaBook } from "react-icons/fa6";
// import { FaRegKeyboard } from "react-icons/fa";
// import { useParams } from 'react-router-dom';
// import { CourseDetail } from './CourseDetail';

// const Javacode = () => {
//   const [activeTab, setActiveTab] = useState("Information");
//   const [newReview, setNewReview] = useState({ name: '', feedback: '' });
//   const [course, setCourse] = useState(null);  
//   const { id } = useParams();

  
//   useEffect(() => {
//     const courseData = CourseDetail.find(course => course.id === parseInt(id));
//     setCourse(courseData);
//   }, [id]);

//   const handleTabChange = (tab) => {
//     setActiveTab(tab);
//   };

//   const handleInputChange = (e) => {
//     const { name, value } = e.target;
//     setNewReview((prevState) => ({
//       ...prevState,
//       [name]: value,
//     }));
//   };

  
//   const handleReviewSubmit = (e) => {
//     e.preventDefault();

//     if (newReview.name && newReview.feedback) {
      
//       const reviewData = {
//         name: newReview.name,
//         userId: "67aef92cc044ca5905bbd38a", 
//         reviewText: newReview.feedback
//       };

//       fetch('http://localhost:7667/api/review/add', {
//         method: 'POST',
//         headers: {
//           'Content-Type': 'application/json',
//         },
//         body: JSON.stringify(reviewData),
//       })
//         .then(response => response.json())
//         .then(data => {
//           if (data.success) {
           
//             setCourse((prevCourse) => {
//               const updatedTabs = prevCourse.tabs.map(tab => {
//                 if (tab.name === "Review") {
//                   tab.content.reviews.push({
//                     name: newReview.name,
//                     feedback: newReview.feedback,
//                     profileImage: 'default-profile-image.jpg', 
//                   });
//                 }
//                 return tab;
//               });

//               return { ...prevCourse, tabs: updatedTabs };
//             });
//             setNewReview({ name: '', feedback: '' }); // Clear the form
//           } else {
//             console.error("Failed to submit review");
//           }
//         })
//         .catch(error => {
//           console.error("Error submitting review:", error);
//         });
//     }
//   };

//   if (!course) {
//     return <div>Course not found</div>;
//   }

//   return (
//     <>
//       <div className="wallpaper-cont">
//         <div className="text">
//           <h1></h1>
//           <div className="button">
//             <div className="Home">Home</div>
//             <div className="line"></div>
//             <div className="Aboutus">Course Details</div>
//           </div>
//         </div>
//       </div>
//       <div>
//         <div key={course.id}>
//           <div className="h2">
//             <h2>{course.title}</h2>
//           </div>

//           <div className="detail_coures">
//             <div className="detail_img">
//               <img src={course.imageUrl || 'default-image-url.jpg'} alt="Course" />
//             </div>
//             <div className="feature_coures">
//               <h4>Free Course Details</h4>
//               <div className="line"></div>
//               <div className="student">
//                 <CiUser size={25} color="green" /> Students: {course.students}
//               </div>
//               <div className="Lessons">
//                 <BiLoaderAlt size={25} color="green" /> Lessons: {course.lessons}
//               </div>
//               <div className="Language">
//                 <LiaLanguageSolid size={25} color="green" /> Language: {course.language}
//               </div>
//               <div className="Prerequisites">
//                 <BsStopwatch size={25} color="green" /> Prerequisites: {course.prerequisites}
//               </div>
//               <div className="Course_Capacity">
//                 <FaBook size={25} color="green" /> Course Capacity: {course.courseCapacity}
//               </div>
//               <div className="Start_Courses">
//                 <FaRegKeyboard size={25} color="green" /> Start Date: {course.startDate}
//               </div>
//             </div>
//           </div>

//           <div className="info_review">
//             <div className="tabs">
//               {course.tabs && course.tabs.map((tab) => (
//                 <div
//                   key={tab.name}
//                   className={`tab-item ${activeTab === tab.name ? "active" : ""}`}
//                   onClick={() => handleTabChange(tab.name)}
//                 >
//                   {tab.name}
//                 </div>
//               ))}
//             </div>

//             <div className="content">
//               {course.tabs && course.tabs.map((tab) => {
//                 if (activeTab === tab.name) {
//                   return (
//                     <div key={tab.name} className="tab-content">
//                       <div className="lin"></div>
//                       <div className="main_information">
//                         <div className="statement">{tab.content?.statement}</div>
//                         <div className="para">
//                           {tab.name === "Information" && tab.content?.description && (
//                             <p>{tab.content.description}</p>
//                           )}
//                           {tab.name === "Information" && tab.content?.keyPoints && (
//                             <div className="key_ponits">
//                               <p>{tab.content.keyPoints}</p>
//                             </div>
//                           )}
//                           {tab.name === "Curriculum" && tab.content?.curriculum && (
//                             <div className="Curriculum">
//                               <table>
//                                 <thead>
//                                   <tr>
//                                     <th>#</th>
//                                     <th>Lecture</th>
//                                     <th>Time</th>
//                                     <th>Seats</th>
//                                   </tr>
//                                 </thead>
//                                 <tbody>
//                                   {tab.content.curriculum.map((lecture, index) => (
//                                     <tr key={index}>
//                                       <td>{index + 1}</td>
//                                       <td>{lecture.lecture}</td>
//                                       <td>{lecture.time}</td>
//                                       <td>{lecture.seats}</td>
//                                     </tr>
//                                   ))}
//                                 </tbody>
//                               </table>
//                             </div>
//                           )}

//                           {tab.name === "Review" && tab.content?.reviews ? (
//                             <div className="review-items">
//                               {tab.content.reviews.length > 0 ? (
//                                 tab.content.reviews.map((review, index) => (
//                                   <div key={index} className="review-item">
//                                     <div className="review-img">
//                                       <img src={review.profileImage} alt={review.name} />
//                                     </div>
//                                     <div className="review-text">
//                                       <div className="name">{review.name}</div>
//                                       <div className="feedback">{review.feedback}</div>
//                                     </div>
//                                   </div>
//                                 ))
//                               ) : (
//                                 <div>No reviews yet.</div>
//                               )}
//                             </div>
//                           ) : (
//                             <div>No reviews available.</div>
//                           )}

                         
//                           {activeTab === "Review" && (
//                             <div className="review-form">
//                               <h3>Submit Your Review</h3>
//                               <form onSubmit={handleReviewSubmit}>
//                                 <input
//                                   type="text"
//                                   name="name"
//                                   placeholder="Your Name"
//                                   value={newReview.name}
//                                   onChange={handleInputChange}
//                                 />
//                                 <textarea
//                                   name="feedback"
//                                   placeholder="Your Review"
//                                   value={newReview.feedback}
//                                   onChange={handleInputChange}
//                                 ></textarea>
//                                 <button type="submit">Submit Review</button>
//                               </form>
//                             </div>
//                           )}
//                         </div>
//                       </div>
//                     </div>
//                   );
//                 }
//                 return null;
//               })}
//             </div>
//           </div>
//         </div>
//       </div>
//     </>
//   );
// };

// export default Javacode;


// ----------------------------
import React, { useState, useEffect } from 'react';
import './java.css';
import { CiUser } from "react-icons/ci";
import { BiLoaderAlt } from "react-icons/bi";
import { LiaLanguageSolid } from "react-icons/lia";
import { BsStopwatch } from "react-icons/bs";
import { FaBook } from "react-icons/fa6";
import { FaRegKeyboard } from "react-icons/fa";
import { useParams } from 'react-router-dom';
import { CourseDetail } from './CourseDetail';

const Javacode = () => {
  const [activeTab, setActiveTab] = useState("Information");
  const [newReview, setNewReview] = useState({ name: '', feedback: '' });
  const [course, setCourse] = useState(null);
  const [userId, setUserId] = useState(localStorage.getItem('userId') || ""); // Use user ID from localStorage or from the logged-in user
  
  const { id } = useParams();

  useEffect(() => {
    const courseData = CourseDetail.find(course => course.id === parseInt(id));
    setCourse(courseData);
  }, [id]);

  const handleTabChange = (tab) => {
    setActiveTab(tab);
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setNewReview((prevState) => ({
      ...prevState,
      [name]: value,
    }));
  };

  // const handleReviewSubmit = (e) => {
  //   e.preventDefault();

  //   if (newReview.name && newReview.feedback) {
  //     const reviewData = {
  //       userId: userId,  
  //       name: newReview.name,
  //       reviewText: newReview.feedback,
  //     };

  //     // Make a request to the backend to save the review in the database
  //     fetch('http://localhost:7667/api/review/add', {
  //       method: 'POST',
  //       headers: {
  //         'Content-Type': 'application/json',
  //       },
  //       body: JSON.stringify(reviewData),
  //     })
  //       .then(response => response.json())
  //       .then(data => {
  //         if (data.success) {
  //           // Add the new review to the course's reviews in the frontend state
  //           setCourse((prevCourse) => {
  //             const updatedTabs = prevCourse.tabs.map(tab => {
  //               if (tab.name === "Review") {
  //                 tab.content.reviews.push({
  //                   name: newReview.name,
  //                   feedback: newReview.feedback,
  //                   profileImage: 'default-profile-image.jpg', // You can update this with actual logic for user's profile image
  //                 });
  //               }
  //               return tab;
  //             });

  //             return { ...prevCourse, tabs: updatedTabs };
  //           });
  //           setNewReview({ name: '', feedback: '' }); // Clear the form after submitting
  //         } else {
  //           console.error("Failed to submit review");
  //         }
  //       })
  //       .catch(error => {
  //         console.error("Error submitting review:", error);
  //       });
  //   }
  // };

  const handleSignUp = (userInfo) => {
    // Simulate user sign up, this should ideally make a POST request to your backend API to register the user
    fetch('http://localhost:7667/api/auth/signup', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(userInfo),
    })
      .then(response => response.json())
      .then(data => {
        if (data.success) {
          // Store user data in localStorage after sign up
          localStorage.setItem('userId', data.userId); // Store userId
          setUserId(data.userId); // Set the state with the userId
        } else {
          console.error("Signup failed:", data.message);
        }
      })
      .catch(error => console.error("Error during signup:", error));
  };

  if (!course) {
    return <div>Course not found</div>;
  }

  return (
    <>
      <div className="wallpaper-cont">
        <div className="text">
          <h1></h1>
          <div className="button">
            <div className="Home">Home</div>
            <div className="line"></div>
            <div className="Aboutus">Course Details</div>
          </div>
        </div>
      </div>
      <div>
        <div key={course.id}>
          <div className="h2">
            <h2>{course.title}</h2>
          </div>

          <div className="detail_coures">
            <div className="detail_img">
              <img src={course.imageUrl || 'default-image-url.jpg'} alt="Course" />
            </div>
            <div className="feature_coures">
              <h4>Free Course Details</h4>
              <div className="line"></div>
              <div className="student">
                <CiUser size={25} color="green" /> Students: {course.students}
              </div>
              <div className="Lessons">
                <BiLoaderAlt size={25} color="green" /> Lessons: {course.lessons}
              </div>
              <div className="Language">
                <LiaLanguageSolid size={25} color="green" /> Language: {course.language}
              </div>
              <div className="Prerequisites">
                <BsStopwatch size={25} color="green" /> Prerequisites: {course.prerequisites}
              </div>
              <div className="Course_Capacity">
                <FaBook size={25} color="green" /> Course Capacity: {course.courseCapacity}
              </div>
              <div className="Start_Courses">
                <FaRegKeyboard size={25} color="green" /> Start Date: {course.startDate}
              </div>
            </div>
          </div>

          <div className="info_review">
            <div className="tabs">
              {course.tabs && course.tabs.map((tab) => (
                <div
                  key={tab.name}
                  className={`tab-item ${activeTab === tab.name ? "active" : ""}`}
                  onClick={() => handleTabChange(tab.name)}
                >
                  {tab.name}
                </div>
              ))}
            </div>

            <div className="content">
              {course.tabs && course.tabs.map((tab) => {
                if (activeTab === tab.name) {
                  return (
                    <div key={tab.name} className="tab-content">
                      <div className="lin"></div>
                      <div className="main_information">
                        <div className="statement">{tab.content?.statement}</div>
                        <div className="para">
                          {tab.name === "Information" && tab.content?.description && (
                            <p>{tab.content.description}</p>
                          )}
                          {tab.name === "Information" && tab.content?.keyPoints && (
                            <div className="key_ponits">
                              <p>{tab.content.keyPoints}</p>
                            </div>
                          )}
                          {tab.name === "Curriculum" && tab.content?.curriculum && (
                            <div className="Curriculum">
                              <table>
                                <thead>
                                  <tr>
                                    <th>#</th>
                                    <th>Lecture</th>
                                    <th>Time</th>
                                    <th>Seats</th>
                                  </tr>
                                </thead>
                                <tbody>
                                  {tab.content.curriculum.map((lecture, index) => (
                                    <tr key={index}>
                                      <td>{index + 1}</td>
                                      <td>{lecture.lecture}</td>
                                      <td>{lecture.time}</td>
                                      <td>{lecture.seats}</td>
                                    </tr>
                                  ))}
                                </tbody>
                              </table>
                            </div>
                          )}

                          {/* {tab.name === "Review" && tab.content?.reviews ? (
                            <div className="review-items">
                              {tab.content.reviews.length > 0 ? (
                                tab.content.reviews.map((review, index) => (
                                  <div key={index} className="review-item">
                                    <div className="review-img">
                                      <img src={review.profileImage} alt={review.name} />
                                    </div>
                                    <div className="review-text">
                                      <div className="name">{review.name}</div>
                                      <div className="feedback">{review.feedback}</div>
                                    </div>
                                  </div>
                                ))
                              ) : (
                                <div>No reviews yet.</div>
                              )}
                            </div>
                          ) : (
                            <div>No reviews available.</div>
                          )}

                          {activeTab === "Review" && (
                            <div className="review-form">
                              <h3>Submit Your Review</h3>
                              <form onSubmit={handleReviewSubmit}>
                                <input
                                  type="text"
                                  name="name"
                                  placeholder="Your Name"
                                  value={newReview.name}
                                  onChange={handleInputChange}
                                />
                                <textarea
                                  name="feedback"
                                  placeholder="Your Review"
                                  value={newReview.feedback}
                                  onChange={handleInputChange}
                                ></textarea>
                                <button type="submit">Submit Review</button>
                              </form>
                            </div>
                          )} */}
                        </div>
                      </div>
                    </div>
                  );
                }
                return null;
              })}
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Javacode;
