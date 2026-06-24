const bcrypt = require('bcryptjs');
const { db, uuidv4 } = require('../db');
const { generateToken } = require('../utils/jwt');

function login(req, res) {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({ message: 'Email and password are required.' });
  }

  const user = db.users.find((u) => u.email === email);

  if (!user || !bcrypt.compareSync(password, user.password)) {
    return res.status(401).json({ message: 'Invalid email or password.' });
  }

  const token = generateToken(user.id);

  return res.status(200).json({
    id: user.id,
    name: user.name,
    email: user.email,
    token,
  });
}

function register(req, res) {
  const { name, email, password } = req.body;

  if (!name || !email || !password) {
    return res.status(400).json({ message: 'Name, email, and password are required.' });
  }

  if (password.length < 6) {
    return res.status(400).json({ message: 'Password must be at least 6 characters.' });
  }

  const exists = db.users.find((u) => u.email === email);
  if (exists) {
    return res.status(400).json({ message: 'Email is already registered.' });
  }

  const newUser = {
    id: `user_${uuidv4()}`,
    name,
    email,
    password: bcrypt.hashSync(password, 10),
  };

  db.users.push(newUser);

  const token = generateToken(newUser.id);

  return res.status(201).json({
    id: newUser.id,
    name: newUser.name,
    email: newUser.email,
    token,
  });
}

module.exports = { login, register };
