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
        {/* <div className="text">
               <h1></h1>
               <div className="button">
              <div className="Home">Home</div>
                <div className="line"></div>
                <div className="Aboutus">RegisteredUsers</div>
                </div>
               
        </div> */}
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

