import React, { useState } from 'react';
import './AddUser.css';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';
import toast from 'react-hot-toast';

const AddUser = () => {
  const User = {
    name: '',
    email: '',
    address: '',
  };

  const [user, setUser] = useState(User);
  const navigate = useNavigate();
  const inputHandler = (e) => {
    const { name, value } = e.target;
    //console.log(name,value)
    setUser({ ...user, [name]: value });
  };

  const submitForm = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post('http://localhost:8000/api/user', user);
      toast.success(res.data.message, { position: 'top-right' });
      navigate('/');
    } catch (error) {
      console.error(error);
      toast.error(error?.response?.data?.message || 'Something went wrong', {
        position: 'top-right',
      });
    }
  };

  return (
    <div className="adduser">
      <Link to="/" type="button" className="btn btn-secondary">
        <i class="fa-solid fa-backward"></i> Back
      </Link>
      <h3>Add New User</h3>
      <form action="" className="addUserForm" onSubmit={submitForm}>
        <div className="inputGroup">
          <label htmlFor="name">Name:</label>
          <input
            type="text"
            id="name"
            onChange={inputHandler}
            name="name"
            autoComplete="off"
            placeholder="Enter Your Name..."
            required
          />
        </div>
        <div className="inputGroup">
          <label htmlFor="email">Email:</label>
          <input
            type="text"
            id="email"
            onChange={inputHandler}
            name="email"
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
            autoComplete="off"
            placeholder="Enter Your Address..."
            required
          />
        </div>
        <div className="inputGroup">
          <button type="submit" class="btn btn-success">
            Submit
          </button>
        </div>
      </form>
    </div>
  );
};

export default AddUser;
