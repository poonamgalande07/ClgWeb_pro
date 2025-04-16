// import React, { useState } from "react";
// import axios from "axios";
// import "./Auth.css";

// const Auth_Model = ({ onClose, setUser }) => {
//     const [isLogin, setIsLogin] = useState(true);
//     const [formData, setFormData] = useState({
//         name: "",
//         surname: "",
//         email: "",
//         password: ""
//     });
//     const [error, setError] = useState("");
//     const [loading, setLoading] = useState(false);

//     const handleChange = (e) => {
//         setFormData({ ...formData, [e.target.name]: e.target.value });
//     };

//     const handleSubmit = async (e) => {
//         e.preventDefault();
//         setLoading(true);
//         setError("");
    
//         try {
//             const url = isLogin
//                 ? "http://localhost:7667/api/auth/signin"
//                 : "http://localhost:7667/api/auth/signup";
    
//             const payload = isLogin
//                 ? { email: formData.email, password: formData.password }
//                 : { name: formData.name, surname: formData.surname, email: formData.email, password: formData.password };
    
//             const response = await axios.post(url, payload, {
//                 withCredentials: true,
//                 headers: { "Content-Type": "application/json" },
//             });
    
//             console.log("Server Response:", response.data);
    
            
//             if (!response.data || !response.data.jwt || !response.data.user) {
//                 throw new Error("Invalid response from server. Missing user data.");
//             }
    
//             const { jwt, user } = response.data;
//             localStorage.setItem("token", jwt);
//             localStorage.setItem("user", JSON.stringify(user));
    
//             setUser(user);
//             onClose();
//         } catch (err) {
//             console.error("Auth Error:", err);
    
//             if (err.response) {
//                 console.log("API Error Response:", err.response.data);
//                 setError(err.response.data.message || "Invalid credentials!");
//             } 
//             else if (err.request) {
//                 setError("Network error! Please check your connection.");
//             }
//              else {
//                 setError("Something went wrong!");
//             }
//         } finally {
//             setLoading(false);
//         }
//     };
    

//     return (
//         <div className="auth-popup">
//             <div className="auth-box">
//                 <div className="close-btn" onClick={onClose}>✖</div>
//                 <h2>{isLogin ? "Login" : "Sign Up"}</h2>

//                 {error && <p className="error-message">❌ {error}</p>}

//                 <form onSubmit={handleSubmit}>
//                     {!isLogin && (
//                         <>
//                             <div className="input-group">
//                                 <label>Name</label>
//                                 <input type="text" name="name" placeholder="Enter your name" onChange={handleChange} required />
//                             </div>
//                             <div className="input-group">
//                                 <label>Surname</label>
//                                 <input type="text" name="surname" placeholder="Enter your surname" onChange={handleChange} required />
//                             </div>
//                         </>
//                     )}

//                     <div className="input-group">
//                         <label>Email</label>
//                         <input type="email" name="email" placeholder="Enter your email" onChange={handleChange} required />
//                     </div>

//                     <div className="input-group">
//                         <label>Password</label>
//                         <input type="password" name="password" placeholder="Enter your password" onChange={handleChange} required />
//                     </div>

//                     <button type="submit" className="auth-btn" disabled={loading}>
//                         {loading ? "Processing..." : isLogin ? "Login" : "Sign Up"}
//                     </button>
//                 </form>

//                 <p onClick={() => setIsLogin(!isLogin)} className="toggle-form">
//                     {isLogin ? "Don't have an account? Sign up" : "Already have an account? Login"}
//                 </p>
//             </div>
//         </div>
//     );
// };

// export default Auth_Model;

// --------------------
import React, { useState } from "react";
import axios from "axios";
import "./Auth.css";

const Auth_Model = ({ onClose, setUser }) => {
    const [isLogin, setIsLogin] = useState(true);
    const [formData, setFormData] = useState({
        name: "",
        surname: "",
        email: "",
        password: ""
    });
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError("");

        try {
            const url = isLogin
                ? "http://localhost:7667/api/auth/signin"
                : "http://localhost:7667/api/auth/signup";

            const payload = isLogin
                ? { email: formData.email, password: formData.password }
                : { name: formData.name, surname: formData.surname, email: formData.email, password: formData.password };

            const response = await axios.post(url, payload, {
                withCredentials: true,
                headers: { "Content-Type": "application/json" },
            });

            console.log("Server Response:", response.data);

            // Check if the response has the expected data (jwt and user)
            if (!response.data || !response.data.jwt || !response.data.user) {
                throw new Error("Invalid response from server. Missing user data.");
            }

            const { jwt, user } = response.data;

            // Store the JWT and user data in localStorage
            localStorage.setItem("token", jwt);
            localStorage.setItem("user", JSON.stringify(user));

            // Set user state and close the modal
            setUser(user);
            onClose();
        } catch (err) {
            console.error("Auth Error:", err);

            // Handle specific error responses from the API
            if (err.response) {
                console.log("API Error Response:", err.response.data);
                setError(err.response.data.message || "Invalid credentials!");
            } else if (err.request) {
                setError("Network error! Please check your connection.");
            } else {
                setError("Something went wrong!");
            }
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="auth-popup">
            <div className="auth-box">
                <div className="close-btn" onClick={onClose}>✖</div>
                <h2>{isLogin ? "Login" : "Sign Up"}</h2>

                {error && <p className="error-message">❌ {error}</p>}

                <form onSubmit={handleSubmit}>
                    {!isLogin && (
                        <>
                            <div className="input-group">
                                <label>Name</label>
                                <input type="text" name="name" placeholder="Enter your name" onChange={handleChange} required />
                            </div>
                            <div className="input-group">
                                <label>Surname</label>
                                <input type="text" name="surname" placeholder="Enter your surname" onChange={handleChange} required />
                            </div>
                        </>
                    )}

                    <div className="input-group">
                        <label>Email</label>
                        <input type="email" name="email" placeholder="Enter your email" onChange={handleChange} required />
                    </div>

                    <div className="input-group">
                        <label>Password</label>
                        <input type="password" name="password" placeholder="Enter your password" onChange={handleChange} required />
                    </div>

                    <button type="submit" className="auth-btn" disabled={loading}>
                        {loading ? "Processing..." : isLogin ? "Login" : "Sign Up"}
                    </button>
                </form>

                <p onClick={() => setIsLogin(!isLogin)} className="toggle-form">
                    {isLogin ? "Don't have an account? Sign up" : "Already have an account? Login"}
                </p>
            </div>
        </div>
    );
};

export default Auth_Model;

