import React, { useEffect, useState } from 'react';
import './User.css';
import axios from 'axios';
import { Link } from 'react-router-dom';
import toast from 'react-hot-toast';

const User = () => {
  const [user, setUser] = useState([]);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const response = await axios.get('http://localhost:8000/api/user');
      setUser(response.data);
    } catch (error) {
      console.log('Error while fetching data', error);
    }
  };

  const deleteUser = async (userId) => {
    try {
      const res = await axios.delete(`http://localhost:8000/api/user/${userId}`);
      setUser((prevUser) => prevUser.filter((user) => user._id !== userId));
      toast.success(res.data.message, { position: 'top-right' });
    } catch (error) {
      console.log(error);
      toast.error("Failed to delete user", { position: 'top-right' });
    }
  };

  return (
    <div className="userTable">
      <Link to="/adduser" type="button" className="btn btn-primary">
        Add Users <i className="fa-solid fa-user-plus"></i>
      </Link>
      {user.length===0?(
        <div className='noData'>
          <h3>No data to display</h3>
          <p>Please add new users...</p>
        </div>
      ):(<table className="table table-bordered">
        <thead>
          <tr>
            <th scope="col">So.no</th>
            <th scope="col">Name</th>
            <th scope="col">Email</th>
            <th scope="col">Address</th>
            <th scope="col">Action</th>
          </tr>
        </thead>
        <tbody>
          {user.map((user, index) => (
            <tr key={user._id}>
              <td>{index + 1}</td>
              <td>{user.name}</td>
              <td>{user.email}</td>
              <td>{user.address}</td>
              <td className="actionButtons">
                <Link to={`/update/${user._id}`} type="button" className="btn btn-info">
                  <i className="fa-solid fa-pen-to-square"></i>
                </Link>
                <button onClick={() => deleteUser(user._id)} type="button" className="btn btn-danger">
                  <i className="fa-solid fa-trash"></i>
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>)}
    </div>
  );
};

export default User;
