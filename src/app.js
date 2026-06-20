import express from 'express';
import authRoutes from './routes/auth.routes.js';
import swaggerUi from 'swagger-ui-express';
import swaggerJsDoc from 'swagger-jsdoc'
import {options} from './swaggerOptions.js'

const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use('/UsersLogin', authRoutes);
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerJsDoc(options)));

const specs = swaggerJsDoc(options);

export default app