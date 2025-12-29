const express = require('express');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
require('dotenv').config();

const {
  createUser,
  findByUsername,
  findAll,
  findById,
  updateUser,
  deleteUser
} = require('../models/User');

const { userSchema, loginSchema } = require('../validations/user.schema');

const router = express.Router();

// REGISTER
router.post('/register', async (req, res) => {
  try {
    const { error, value } = userSchema.validate(req.body);
    if (error)
      return res.status(400).json({ error: error.details[0].message });

    const exists = await findByUsername(value.username);
    if (exists)
      return res.status(409).json({ error: 'Username already exists' });

    const hashed = await bcrypt.hash(value.password, 10);

    const user = {
      ...value,
      password: hashed,
      type: 'user',
      createdAt: new Date()
    };

    const result = await createUser(user);
    res.status(201).json({ message: 'User registered', id: result.id });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// LOGIN
router.post('/login', async (req, res) => {
  try {
    const { error } = loginSchema.validate(req.body);
    if (error)
      return res.status(400).json({ error: error.details[0].message });

    const { username, password } = req.body;
    const user = await findByUsername(username);

    if (!user)
      return res.status(404).json({ error: 'User not found' });

    const valid = await bcrypt.compare(password, user.password);
    if (!valid)
      return res.status(401).json({ error: 'Invalid password' });

    const token = jwt.sign(
      { id: user._id, username: user.username },
      process.env.JWT_SECRET,
      { expiresIn: '1h' }
    );

    res.json({ message: 'Login successful', token });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// GET ALL USERS
router.get('/', async (req, res) => {
  try {
    const users = await findAll();
    const safe = users.map(u => {
      delete u.password;
      return u;
    });
    res.json(safe);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// GET USER BY ID
router.get('/:id', async (req, res) => {
  try {
    const user = await findById(req.params.id);
    delete user.password;
    res.json(user);
  } catch {
    res.status(404).json({ error: 'User not found' });
  }
});

// UPDATE USER
router.put('/:id', async (req, res) => {
  try {
    const result = await updateUser(req.params.id, req.body);
    res.json({ message: 'User updated', id: result.id });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// DELETE USER
router.delete('/:id', async (req, res) => {
  try {
    await deleteUser(req.params.id);
    res.json({ message: 'User deleted' });
  } catch {
    res.status(404).json({ error: 'User not found' });
  }
});

module.exports = router;
