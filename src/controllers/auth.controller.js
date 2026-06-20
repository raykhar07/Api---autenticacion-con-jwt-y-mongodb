import { UserModel } from '../models/User.js'; 
import jwt from 'jsonwebtoken';
import { config } from '../config.js';

export const signup = async (req, res, next) => {
  const { nombre, apellido, password, carrera_universitaria, cedula } = req.body;
  const newUser = new UserModel({
    nombre,
    apellido,
    password,
    carrera_universitaria,
    cedula
  });
  newUser.password = await newUser.encryptPassword(newUser.password);
  console.log(newUser)
  await newUser.save();
  const token = jwt.sign(
    { id: newUser._id }, 
    config.SECRET_KEY, 
    {expiresIn: 60 * 60 * 24}
  )
  res.json({
    message : 'signup successfully',
    user: newUser,
    token
  })
}

export const me = async (req, res) => {
  const user = await UserModel.findById(req.userId, {password: 0})
  if (!user) return res.status(404).json({ auth: false, message: 'No user found' });
  res.json({
    auth: true,
    message : 'access successfully',
    data: user
  })
}

export const signin = async (req, res) => {
  const { nombre, password } = req.body;

  const login = await UserModel.findOne({nombre: nombre});
  if (!login) return res.status(404).json({ auth: false, message: 'No user found' });
  login

  const passwordIsValid = await login.validatePassword(password)
  console.log(passwordIsValid)
  if (!passwordIsValid) return res.status(401).json({ auth: false, message: 'Invalid password' });
  const token = jwt.sign({ id: login._id }, config.SECRET_KEY, { expiresIn: 60 * 60 * 24 })
  res.json({
    message : 'signin successfully',
    token: token
  })
}