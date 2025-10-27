import dotenv from 'dotenv';

// Cargar variables del archivo .env
dotenv.config();

export const config = {
	port: process.env.PORT || 4000,
	appName: process.env.APP_NAME || 'API Usuarios',
};
