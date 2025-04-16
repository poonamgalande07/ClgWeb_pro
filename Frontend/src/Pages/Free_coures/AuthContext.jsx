// // AuthContext.jsx
// import React, { createContext, useContext, useState } from 'react';

// // Create a Context for authentication data
// const AuthContext = createContext();

// // Custom hook to use the authentication context
// export const useAuth = () => {
//   return useContext(AuthContext);
// };

// // Context provider component
// export const AuthProvider = ({ children }) => {
//   const [userId, setUserId] = useState(null);  // You can initialize the userId from local storage, API, etc.
//   const [userName, setUserName] = useState('');

//   return (
//     <AuthContext.Provider value={{ userId, setUserId, userName, setUserName }}>
//       {children}
//     </AuthContext.Provider>
//   );
// };
