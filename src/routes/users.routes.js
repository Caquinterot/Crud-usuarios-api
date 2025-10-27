import express from 'express';
import { users } from '../db/users.db.js';

const router = express.Router();

//  contador para IDs numéricos
let currentId = users.length > 0 ? users.length : 0;

//  GET /users → obtener todos los usuarios
router.get('/', (req, res) => {
	res.json(users);
});

//  GET /users/:id → obtener usuario por id
router.get('/:id', (req, res) => {
	const id = parseInt(req.params.id);
	const user = users.find((u) => u.id === id);
	if (!user) return res.status(404).json({ message: 'Usuario no encontrado' });
	res.json(user);
});

//  POST /users → crear usuario
router.post('/', (req, res) => {
	const { first_name, last_name, email, password, birthday } = req.body;

	if (!first_name || !last_name || !email || !password || !birthday) {
		return res.status(400).json({
			message:
				'Todos los campos (first_name, last_name, email, password, birthday) son obligatorios',
		});
	}

	// Incrementar contador y crear nuevo usuario
	currentId += 1;
	const newUser = {
		id: currentId,
		first_name,
		last_name,
		email,
		password,
		birthday,
	};

	users.push(newUser);
	res.status(201).json({
		message: 'Usuario creado correctamente',
		user: newUser,
	});
});

//  PUT /users/:id → actualizar usuario
router.put('/:id', (req, res) => {
	const id = parseInt(req.params.id);
	const index = users.findIndex((u) => u.id === id);

	if (index === -1)
		return res.status(404).json({ message: 'Usuario no encontrado' });

	const { first_name, last_name, email, password, birthday } = req.body;

	users[index] = {
		...users[index],
		first_name,
		last_name,
		email,
		password,
		birthday,
	};

	res.json({
		message: 'Usuario actualizado correctamente',
		user: users[index],
	});
});

//  DELETE /users/:id → eliminar usuario
router.delete('/:id', (req, res) => {
	const id = parseInt(req.params.id);
	const index = users.findIndex((u) => u.id === id);

	if (index === -1)
		return res.status(404).json({ message: 'Usuario no encontrado' });

	const deleted = users.splice(index, 1);
	res.json({ message: 'Usuario eliminado correctamente', user: deleted[0] });
});

export default router;
