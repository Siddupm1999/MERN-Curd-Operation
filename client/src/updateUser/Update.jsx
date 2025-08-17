import React, { useState, useEffect } from 'react';
import './Update.css';
import { Link, useNavigate, useParams } from 'react-router-dom';
import axios from 'axios';
import toast from 'react-hot-toast';

const UpdateUser = () => {
  const initialUser = {
    name: '',
    email: '',
    address: '',
  };

  const [user, setUser] = useState(initialUser);
  const navigate = useNavigate();
  const { id } = useParams(); 

  useEffect(() => {
    // Load existing user data to prefill the form
    const fetchUser = async () => {
      try {
        const res = await axios.get(`http://localhost:8000/api/user/${id}`);
        setUser(res.data);
      } catch (err) {
        toast.error("Failed to fetch user data.");
      }
    };
    fetchUser();
  }, [id]);

  const inputHandler = (e) => {
    const { name, value } = e.target;
    setUser({ ...user, [name]: value });
  };

  const submitForm = async (e) => {
  e.preventDefault();
  try {
    await axios.put(`http://localhost:8000/api/user/${id}`, user);
    toast.success('User updated successfully!', { position: 'top-right' });
    navigate('/');
  } catch (error) {
    toast.error('Failed to update user');
    console.error(error);
  }
};

  return (
    <div className="adduser">
      <Link to="/" type="button" className="btn btn-secondary">
        <i className="fa-solid fa-backward"></i> Back
      </Link>
      <h3>Update User</h3>
      <form className="addUserForm" onSubmit={submitForm}>
        <div className="inputGroup">
          <label htmlFor="name">Name:</label>
          <input
            type="text"
            id="name"
            onChange={inputHandler}
            name="name"
            value={user.name}
            autoComplete="off"
            placeholder="Enter Your Name..."
            required
          />
        </div>
        <div className="inputGroup">
          <label htmlFor="email">Email:</label>
          <input
            type="email"
            id="email"
            onChange={inputHandler}
            name="email"
            value={user.email}
            autoComplete="off"
            placeholder="Enter Your Email..."
            required
          />
        </div>
        <div className="inputGroup">
          <label htmlFor="address">Address:</label>
          <input
            type="text"
            id="address"
            onChange={inputHandler}
            name="address"
            value={user.address}
            autoComplete="off"
            placeholder="Enter Your Address..."
            required
          />
        </div>
        <div className="inputGroup">
          <button type="submit" className="btn btn-success">
            Update
          </button>
        </div>
      </form>
    </div>
  );
};

export default UpdateUser;
