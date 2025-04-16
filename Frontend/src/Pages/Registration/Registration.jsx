// import React, { useEffect, useState } from "react";
// import axios from "axios";
// import { toast } from "react-toastify";
// import './Registration.css'
// const Registration = () => {
//   const [userId,setUserId] = useState(null)
//   console.log(userId)
//   const [formData, setFormData] = useState({
//     firstName: "",
//     middleName: "",
//     lastName: "",
//     dob: "",
//     gender: "",
//     email: "",
//     phone: "",
//     address: "",
//     aadhar: "",
//     board: "",
//     schoolName: "",
//     passingYear: "",
//     percentage: "",
//     city: "",
//   });

//   const [loading, setLoading] = useState(false);

//   // Retrieve userId from localStorage
//   useEffect(() => {
//     const storedUser = JSON.parse(localStorage.getItem("user"));
//     if (storedUser && storedUser._id) {
//       setUserId(storedUser._id);
//     }
//   }, []);
//   // Handle Input Change
//   const handleChange = (e) => {
//     const { name, value } = e.target;
//     setFormData((prev) => ({
//       ...prev,
//       [name]: value.trim(),
//     }));
//   };

//   // Handle Form Submission
//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     if (!userId) {
//       toast.error("User ID not found. Please log in again.");
//       return;
//     }

//     setLoading(true);

//     try {
//       const apiUrl = `http://localhost:7667/api/course/registration/create/${userId}`;

//       const response = await axios.post(apiUrl, formData);
//       console.log(response)
//       toast.success("Registration successful!");

//       // Reset form after successful registration
//       setFormData({
//         firstName: "",
//         middleName: "",
//         lastName: "",
//         dob: "",
//         gender: "",
//         email: "",
//         phone: "",
//         address: "",
//         aadhar: "",
//         board: "",
//         schoolName: "",
//         passingYear: "",
//         percentage: "",
//         city: "",
//       });
//     } catch (error) {
//       toast.error(error.response?.data?.message || "Registration failed");
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <>
//     <div className="wallpaper-container">
//    <div className="text">
//            <h1></h1>
//            <div className="button">
//             <div className="Home">Home</div>
//             <div className="line"></div>
//             <div className="Aboutus">Registration</div>
//            </div>
           
//         </div>
//         </div>
//     <div className="form_section">
  
//     <form onSubmit={handleSubmit} className="register-form">
//       <div className="form_group">
//       <h2>Register</h2>
//       </div>
//       <div className="form_group">
//         <div className="input_box">
//           <label>First Name</label>
//           <input type="text" name="firstName" placeholder="First Name" value={formData.firstName} onChange={handleChange} required />
//         </div>
//         <div className="input_box">
//           <label>Middle Name</label>
//           <input type="text" name="middleName" placeholder="Middle Name (Optional)" value={formData.middleName} onChange={handleChange} />
//         </div>
//       </div>
      
//       <div className="form_group">
//         <div className="input_box">
//           <label>Last Name</label>
//           <input type="text" name="lastName" placeholder="Last Name" value={formData.lastName} onChange={handleChange} required />
//         </div>
//         <div className="input_box">
//           <label>Date of Birth</label>
//           <input type="date" name="dob" value={formData.dob} onChange={handleChange} required />
//         </div>
//       </div>
      
//       <div className="form_group">
//         <div className="input_box">
//           <label>Gender</label>
//           <select name="gender" value={formData.gender} onChange={handleChange} required>
//             <option value="">Select Gender</option>
//             <option value="Male">Male</option>
//             <option value="Female">Female</option>
//             <option value="Other">Other</option>
//           </select>
//         </div>
//         <div className="input_box">
//           <label>Email</label>
//           <input type="email" name="email" placeholder="Email" value={formData.email} onChange={handleChange} required />
//         </div>
//       </div>
      
//       <div className="form_group">
//         <div className="input_box">
//           <label>Mobile Number</label>
//           <input type="text" name="phone" placeholder="Mobile Number" value={formData.phone} onChange={handleChange} required />
//         </div>
//         <div className="input_box">
//           <label>Address</label>
//           <input type="text" name="address" placeholder="Address" value={formData.address} onChange={handleChange} required />
//         </div>
//       </div>
      
//       <div className="form_group">
//         <div className="input_box">
//           <label>Aadhar Number</label>
//           <input type="text" name="aadhar" placeholder="Aadhar Number" value={formData.aadhar} onChange={handleChange} required />
//         </div>
//         <div className="input_box">
//           <label>Board</label>
//           <select name="board" value={formData.board} onChange={handleChange} required>
//             <option value="">Select Board</option>
//             <option value="CBSE">CBSE</option>
//             <option value="ICSE">ICSE</option>
//             <option value="State Board">State Board</option>
//             <option value="Other">Other</option>
//           </select>
//         </div>
//       </div>
      
//       <div className="form_group">
//         <div className="input_box">
//           <label>School Name</label>
//           <input type="text" name="schoolName" placeholder="School Name" value={formData.schoolName} onChange={handleChange} required />
//         </div>
//         <div className="input_box">
//           <label>Passing Year</label>
//           <input type="text" name="passingYear" placeholder="Passing Year" value={formData.passingYear} onChange={handleChange} required />
//         </div>
//       </div>
      
//       <div className="form_group">
//         <div className="input_box">
//           <label>Percentage</label>
//           <input type="number" name="percentage" placeholder="Percentage" value={formData.percentage} onChange={handleChange} required />
//         </div>
//         <div className="input_box">
//           <label>City</label>
//           <select name="city" value={formData.city} onChange={handleChange} required>
//             <option value="">Select City</option>
//             <option value="Mumbai">Mumbai</option>
//             <option value="Delhi">Delhi</option>
//             <option value="Bangalore">Bangalore</option>
//             <option value="Chennai">Chennai</option>
//             <option value="Other">Other</option>
//           </select>
//         </div>
//       </div>
      
//       <button type="submit" className="reg_btn" disabled={loading}>
//         {loading ? "Registering..." : "Register"}
//       </button>
//     </form>
//   </div>
//   </>
//   );
// };

// export default Registration;



import React, { useEffect, useState } from "react";
import axios from "axios";
import { toast } from "react-toastify";
import './Registration.css'
const Register = () => {
  const [userId,setUserId] = useState(null)
  console.log(userId)
  const [formData, setFormData] = useState({
    firstName: "",
    middleName: "",
    lastName: "",
    dob: "",
    gender: "",
    email: "",
    phone: "",
    address: "",
    aadhar: "",
    board: "",
    schoolName: "",
    passingYear: "",
    percentage: "",
    city: "",
  });

  const [loading, setLoading] = useState(false);

  // Retrieve userId from localStorage
  useEffect(() => {
    const storedUser = JSON.parse(localStorage.getItem("user"));
    if (storedUser && storedUser._id) {
      setUserId(storedUser._id);
    }
  }, []);
  // Handle Input Change
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value.trim(),
    }));
  };

  // Handle Form Submission
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!userId) {
      toast.error("User ID not found. Please log in again.");
      return;
    }

    setLoading(true);

    try {
      const apiUrl = `http://localhost:7667/api/course/registration/create/${userId}`;

      const response = await axios.post(apiUrl, formData);
      console.log(response)
      toast.success("Registration successful!");

      // Reset form after successful registration
      setFormData({
        firstName: "",
        middleName: "",
        lastName: "",
        dob: "",
        gender: "",
        email: "",
        phone: "",
        address: "",
        aadhar: "",
        board: "",
        schoolName: "",
        passingYear: "",
        percentage: "",
        city: "",
      });
    } catch (error) {
      toast.error(error.response?.data?.message || "Registration failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
    <div className="wallpaper-container">
        <div className="text">
               <h1></h1>
               <div className="button">
              <div className="Home">Home</div>
                <div className="line"></div>
                <div className="Aboutus">Registration</div>
                </div>
               
        </div>
            </div>
    <div className="form_section">
  
    <form onSubmit={handleSubmit} className="register-form">
      <div className="form_group">
      <h2>Registration Form</h2>
      </div>
      <div className="form_group">
        <div className="input_box">
          <label>First Name</label>
          <input type="text" name="firstName" placeholder="First Name" value={formData.firstName} onChange={handleChange} required />
        </div>
        <div className="input_box">
          <label>Middle Name</label>
          <input type="text" name="middleName" placeholder="Middle Name (Optional)" value={formData.middleName} onChange={handleChange} />
        </div>
      </div>
      
      <div className="form_group">
        <div className="input_box">
          <label>Last Name</label>
          <input type="text" name="lastName" placeholder="Last Name" value={formData.lastName} onChange={handleChange} required />
        </div>
        <div className="input_box">
          <label>Date of Birth</label>
          <input type="date" name="dob" value={formData.dob} onChange={handleChange} required />
        </div>
      </div>
      
      <div className="form_group">
        <div className="input_box">
          <label>Gender</label>
          <select name="gender" value={formData.gender} onChange={handleChange} required>
            <option value="">Select Gender</option>
            <option value="Male">Male</option>
            <option value="Female">Female</option>
            <option value="Other">Other</option>
          </select>
        </div>
        <div className="input_box">
          <label>Email</label>
          <input type="email" name="email" placeholder="Email" value={formData.email} onChange={handleChange} required />
        </div>
      </div>
      
      <div className="form_group">
        <div className="input_box">
          <label>Mobile Number</label>
          <input type="text" name="phone" placeholder="Mobile Number" value={formData.phone} onChange={handleChange} required />
        </div>
        <div className="input_box">
          <label>Address</label>
          <input type="text" name="address" placeholder="Address" value={formData.address} onChange={handleChange} required />
        </div>
      </div>
      
      <div className="form_group">
        <div className="input_box">
          <label>Aadhar Number</label>
          <input type="text" name="aadhar" placeholder="Aadhar Number" value={formData.aadhar} onChange={handleChange} required />
        </div>
        <div className="input_box">
          <label>Board</label>
          <select name="board" value={formData.board} onChange={handleChange} required>
            <option value="">Select Board</option>
            <option value="CBSE">CBSE</option>
            <option value="ICSE">ICSE</option>
            <option value="State Board">State Board</option>
            <option value="Other">Other</option>
          </select>
        </div>
      </div>
      
      <div className="form_group">
        <div className="input_box">
          <label>School Name</label>
          <input type="text" name="schoolName" placeholder="School Name" value={formData.schoolName} onChange={handleChange} required />
        </div>
        <div className="input_box">
          <label>Passing Year</label>
          <input type="text" name="passingYear" placeholder="Passing Year" value={formData.passingYear} onChange={handleChange} required />
        </div>
      </div>
      
      <div className="form_group">
        <div className="input_box">
          <label>Percentage</label>
          <input type="number" name="percentage" placeholder="Percentage" value={formData.percentage} onChange={handleChange} required />
        </div>
        <div className="input_box">
          <label>City</label>
          <select name="city" value={formData.city} onChange={handleChange} required>
            <option value="">Select City</option>
            <option value="Mumbai">Mumbai</option>
            <option value="Delhi">Delhi</option>
            <option value="Bangalore">Bangalore</option>
            <option value="Chennai">Chennai</option>
            <option value="Other">Other</option>
          </select>
        </div>
      </div>
      
      <button type="submit" className="reg_btn" disabled={loading}>
        {loading ? "Registering..." : "Register"}
      </button>
    </form>
  </div>
  </>
  );
};

export default Register;

