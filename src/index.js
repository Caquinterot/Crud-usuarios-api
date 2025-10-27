import express from 'express';
import cors from 'cors';
import userRoutes from './routes/users.routes.js';
import { config } from './config/env.js';

const app = express();

//  Middlewares
app.use(cors());
app.use(express.json());

// Rutas principales
app.use('/users', userRoutes);

// Ruta base de verificación
app.get('/', (req, res) => {
	res.send(`${config.appName} corriendo correctamente`);
});

// Iniciar servidor
app.listen(config.port, () => {
	console.log(`Servidor corriendo en http://localhost:${config.port}`);
});
