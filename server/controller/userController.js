import User from '../model/userModel.js';
import mongoose from 'mongoose';
import route from '../routes/userRoute.js';

//post-create function
export const create = async (req, res) => {
  try {
    const newUser = new User(req.body);
    const { email } = newUser;

    const userExits = await User.findOne({ email });
    if (userExits) {
      return res.status(400).json({ message: 'User already exits' });
    }
    const savedData = await newUser.save();
    //res.status(200).json(savedData);
    res.status(200).json({message:"User created sucessfully"});
  } catch (error) {
    res.status(500).json({ errorMessage: error.message });
  }
};

//Get user function
export const getAllUsers = async (req, res) => {
  try {
    const userData = await User.find();
    if (!userData || userData.length === 0) {
      return res.status(404).json({ message: 'User data not found.' });
    }
    res.status(200).json(userData);
  } catch (error) {
    res.status(500).json({ errorMessage: error.message });
  }
};

//Get user by id function
export const getUserById = async (req, res) => {
  try {
    const id = req.params.id;
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ message: 'Invalid user ID' });
    }

    const user = await User.findById(id);

    if (!user) {
      return res.status(404).json({ message: 'User data not found.' });
    }

    res.status(200).json(user);
  } catch (error) {
    res.status(500).json({ errorMessage: error.message });
  }
};

//Uodate users
export const update = async (req, res) => {
  try {
    const id = req.params.id;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ message: 'Invalid user ID' });
    }

    const user = await User.findById(id);

    if (!user) {
      return res.status(404).json({ message: 'User data not found.' });
    }

    const updatedData = await User.findByIdAndUpdate(id, req.body, {
      new: true,
    });
    //res.status(200).json(updatedData);
    res.status(200).json({message:"User Updated sucessfully"});
  } catch (error) {
    res.status(500).json({ errorMessage: error.message });
  }
};

//Delete the user
export const deleteUser = async (req, res) => {
  try {
    const id = req.params.id;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ message: 'Invalid user ID' });
    }

    const user = await User.findById(id);

    if (!user) {
      return res.status(404).json({ message: 'User data not found.' });
    }
    await User.findByIdAndDelete(id);
    res.status(200).json({ message: 'user deleted succesfully' });
  } catch (error) {
    res.status(500).json({ errorMessage: error.message });
  }
};
