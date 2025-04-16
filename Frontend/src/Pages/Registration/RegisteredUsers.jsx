


// export default RegisteredUsers;
//-------------------------------------
// import React, { useEffect, useState } from 'react';
// import axios from 'axios';
// import './Regiser.css'

// const RegisteredUsers = () => {
//   const [users, setUsers] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState(null);
//   const [selectedUserId, setSelectedUserId] = useState(null);
//   const [selectedField, setSelectedField] = useState('firstName');
//   const [newValue, setNewValue] = useState('');

//   useEffect(() => {
//     fetchUsers();
//   }, []);

//   const fetchUsers = async () => {
//     try {
//       const response = await axios.get('http://localhost:7667/api/course/registrations');
//       setUsers(response.data);
//       setLoading(false);
//     } catch (err) {
//       setError('Failed to fetch users');
//       setLoading(false);
//     }
//   };

//   const handleDelete = async (userId) => {
//     try {
//       await axios.delete(`http://localhost:7667/api/course/${userId}`);
//       setUsers(users.filter(user => user._id !== userId));
//     } catch (err) {
//       setError('Failed to delete user');
//     }
//   };

//   const handleUpdate = async () => {
//     if (!selectedUserId || newValue.trim() === '') {
//       alert('Please select a user and provide a new value.');
//       return;
//     }

//     try {
//       const userToUpdate = users.find(user => user._id === selectedUserId);
//       const updatedUser = { ...userToUpdate, [selectedField]: newValue };

//       await axios.put(`http://localhost:7667/api/course/${selectedUserId}`, updatedUser);

//       setUsers(users.map(user =>
//         user._id === selectedUserId ? { ...user, [selectedField]: newValue } : user
//       ));

//       setNewValue('');
//       setSelectedUserId(null);
//     } catch (err) {
//       setError('Failed to update user');
//     }
//   };

//   if (loading) return <p>Loading...</p>;
//   if (error) return <p style={{ color: 'red' }}>{error}</p>;

//   return (
//     <div>
//       <div className="wallpaper-container">
//         <div className="text">
//                <h1></h1>
//                <div className="button">
//               <div className="Home">Home</div>
//                 <div className="line"></div>
//                 <div className="Aboutus">Registration</div>
//                 </div>
               
//         </div>
//             </div>
//       <h2>Registered Users</h2>
//       <table border="1" cellPadding="5">
//         <thead>
//           <tr>
//             <th>First Name</th>
//             <th>Middle Name</th>
//             <th>Last Name</th>
//             <th>Email</th>
//             <th>Aadhar</th>
            
//            <th>Actions</th>
//           </tr>
//         </thead>
//         <tbody>
//           {users.map((user) => (
//             <tr key={user._id}>
//               <td>{user.firstName}</td>
//               <td>{user.middleName}</td>
//               <td>{user.lastName}</td>
//               <td>{user.email}</td>
//               <td>{user.aadhar}</td>
              
//               <td>
//                 <button onClick={() => {
//                   setSelectedUserId(user._id);
//                   setSelectedField('firstName');
//                   setNewValue(user.firstName);
//                 }}>Update First Name</button>

//                 <button onClick={() => {
//                   setSelectedUserId(user._id);
//                   setSelectedField('email');
//                   setNewValue(user.email);
//                 }}>Update Email</button>

//                 <button onClick={() => handleDelete(user._id)}>Delete</button>
//               </td>
//             </tr>
//           ))}
//         </tbody>
//       </table>

//       <div style={{ marginTop: '20px' }}>
//         <h3>Update User</h3>
//         <select onChange={(e) => setSelectedField(e.target.value)} value={selectedField}>
//           <option value="firstName">First Name</option>
//           <option value="middleName">Middle Name</option>
//           <option value="lastName">Last Name</option>
//           <option value="email">Email</option>
//           <option value="aadhar">Aadhar</option>
//         </select>
//         <input
//           type="text"
//           value={newValue}
//           onChange={(e) => setNewValue(e.target.value)}
//           placeholder={`New ${selectedField}`}
//         />
//         <button onClick={handleUpdate}>Save Changes</button>
//       </div>
//     </div>
//   );
// };

// export default RegisteredUsers;
// ---------------------------------------------
import React, { useEffect, useState } from 'react';
import axios from 'axios';
import './Regiser.css'

const RegisteredUsers = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selectedUserId, setSelectedUserId] = useState(null);
  const [selectedField, setSelectedField] = useState('firstName');
  const [newValue, setNewValue] = useState('');

  useEffect(() => {
    fetchUsers();
  }, []);

  const fetchUsers = async () => {
    try {
      const response = await axios.get('http://localhost:7667/api/course/registrations');
      setUsers(response.data);
      setLoading(false);
    } catch (err) {
      setError('Failed to fetch users');
      setLoading(false);
    }
  };

  

  if (loading) return <p>Loading...</p>;
  if (error) return <p style={{ color: 'red' }}>{error}</p>;

  return (
    <div>
      <div className="wallpaper-container">
        <div className="text">
               <h1></h1>
               <div className="button">
              <div className="Home">Home</div>
                <div className="line"></div>
                <div className="Aboutus">RegisteredUsers</div>
                </div>
               
        </div>
            </div>
     <div className="head"> <h2>Registered Users</h2></div>
    <div className="Table_con">
    <table border="1" cellPadding="5">
        <thead>
          <tr>
            <th>First Name</th>
            <th>Middle Name</th>
            <th>Last Name</th>
            <th>Email</th>
           
          </tr>
        </thead>
        <tbody>
          {users.map((user) => (
            <tr key={user._id}>
              <td>{user.firstName}</td>
              <td>{user.middleName}</td>
              <td>{user.lastName}</td>
              <td>{user.email}</td>
             
            </tr>
          ))}
        </tbody>
      </table>
    </div>

    </div>
  );
};

export default RegisteredUsers;

