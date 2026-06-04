import express from 'express';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { sql } from './db.js';

const router = express.Router();

const JWT_SECRET = process.env.JWT_SECRET;



// Helper to create JWT token

function createToken(payload) {

  if (!JWT_SECRET) {

    throw new Error('JWT secret is not configured');

  }

  return jwt.sign(payload, JWT_SECRET, { expiresIn: '7d' });

}



// Helper to validate required fields

function requireFields(obj, fields) {

  const missing = fields.filter((f) => !obj[f]);

  return missing.length ? missing : null;

}



// ---- SIGNUP ----

router.post('/signup', async (req, res) => {
      RETURNING id, username, email

    `;

    const user = rows[0];


    const token = createToken({ id: user.id, username: user.username });

    res.json({ token, user });


// ---- LOGIN ----

router.post('/login', async (req, res) => {

  const missing = requireFields(req.body, ['username', 'password']);

  if (missing) {

    return res.status(400).json({ error: `Missing fields: ${missing.join(', ')}` });

  }

  const { username, password } = req.body;





      return res.status(401).json({ error: 'Invalid credentials' });

    }




    const token = createToken({ id: user.id, username: user.username });

    res.json({

      token,


// ---- VERIFY TOKEN (optional, for auto-login on refresh) ----

router.get('/me', async (req, res) => {

  const auth = req.headers.authorization;


  if (!auth?.startsWith('Bearer ')) {

    return res.status(401).json({ error: 'No token' });

  }



  try {

    const payload = jwt.verify(auth.slice(7), JWT_SECRET);
