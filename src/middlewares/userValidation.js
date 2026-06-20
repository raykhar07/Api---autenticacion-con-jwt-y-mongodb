import { z } from 'zod';
import { userSchemaValidation } from '../models/User.js';

export const userValidation = (req, res, next) => {
  const result = userSchemaValidation.safeParse(req.body);
  if (!result.success) {
    return res.status(400).json({
      message: 'Validation error',
      errors: result.error.errors
    })
  }
  req.body = result.data
  next();
}