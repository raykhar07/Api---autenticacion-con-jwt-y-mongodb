import { Schema, model } from 'mongoose';
import bcrypt from 'bcryptjs';
import z from 'zod';

const userSchema = new Schema({
  nombre: { type: String, required: true},
  apellido: { type: String, required: true },
  password: { type: String, required: true, minlength: 6 },
  carrera_universitaria: { type: String, required: true },
  cedula: { type: Number, required: true, unique: true },
})

export const userSchemaValidation = z.object({
  nombre: z.string().min(1, 'El nombre es requerido'),
  apellido: z.string().min(1, 'El apellido es requerido'),
  password: z.string().min(6, 'La contraseña debe tener al menos 6 caracteres'),
  carrera_universitaria: z.string().min(1, 'La carrera universitaria es requerida'),
  cedula: z.number().positive('La cédula debe ser un número positivo').int('La cédula debe ser un número entero')
})

userSchema.methods.encryptPassword = async (password) => {
  const salt = await bcrypt.genSalt(10)
  return await bcrypt.hash(password, salt)
}

userSchema.methods.validatePassword = function (password) {
  return bcrypt.compare(password, this.password);
}

export const UserModel = model('User', userSchema)