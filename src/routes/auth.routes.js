import { Router } from 'express';
import { verifyToken } from '../controllers/verifyToken.controller.js';
import { userValidation } from '../middlewares/userValidation.js';
import { signup, me, signin } from '../controllers/auth.controller.js';


const router = Router();

/**
 * @swagger
 * components: 
 *  schemas:
 *    logins:
 *      type: object
 *      properties:
 *        nombre: 
 *          type: string
 *          description: Nombre del usuario
 *        apellido:
 *          type: string
 *          description: Apellido del usuario
 *        password:
 *          type: string
 *          description: Contraseña del usuario
 *        carrera_universitaria:
 *          type: string
 *          description: Carrera universitaria del usuario
 *        cedula:
 *          type: number
 *          description: Cédula del usuario
 *      required:
 *        - nombre
 *        - apellido   
 *        - password
 *        - carrera_universitaria
 *        - cedula
 *      example: 
 *        nombre: "John"
 *        apellido: "Doe"
 *        password: "password123"
 *        carrera_universitaria: "Ingeniería en Sistemas"
 *        cedula: 123456789
 *    ErrorResponse:
 *      type: object
 *      properties:
 *        auth: 
 *          type: boolean
 *        message:
 *          type: string
 *      example:
 *       auth: false
 *       message: No user found
 */

/**
 * @swagger
 *  tags:
 *    name: UsersLogin
 *    description: endpoint tasks management
 */

/**
 * @swagger
 * /UsersLogin/signup:
 *   post:
 *     summary: Create a new user
 *     tags: [UsersLogin]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/logins'
 *     responses:
 *       200:
 *         description: the information of the user created
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/logins'
 *       400:
 *         description: Error de validación
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ErrorResponse'   
 */

router.post('/signup', userValidation, signup)

/**
 * @swagger
 * /UsersLogin/me:
 *   get:
 *     summary: Get user information
 *     tags: [UsersLogin]
 *     security:
 *       - x-access-token: []
 *     responses:
 *       200:
 *         description: the information of the user
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/logins'
 *       400:
 *         description: Error de validación
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ErrorResponse'   
 */

router.get('/me', verifyToken, me)

/**
 * @swagger
 * /UsersLogin/signin:
 *   post:
 *     summary: Sign in a user
 *     tags: [UsersLogin]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/logins'
 *     responses:
 *       200:
 *         description: the information of the user registered
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/logins'
 *       401:
 *         description: invalid pasword
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ErrorResponse'   
 *       404:
 *        description: No user found
 *        content:
 *          application/json:
 *            schema:
 *              $ref: '#/components/schemas/ErrorResponse'
 */

router.post('/signin', signin)

export default router;