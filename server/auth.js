import express from 'express';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { sql } from './db.js';


const router = express.Router();

const JWT_SECRET = process.env.JWT_SECRET;



/** Helper to generate JWT */

const generateToken = (payload) =>

  jwt.sign(payload, JWT_SECRET, { expiresIn: '7d' });



// ---- SIGNUP ----

router.post('/signup', async (req, res) => {

      return res.status(409).json({ error: 'Username or email already taken' });
    }

    const passwordHash = await bcrypt.hash(password, 10);
    const rows = await sql`
      INSERT INTO users (username, email, password_hash)
      VALUES (${username}, ${email}, ${passwordHash})
      RETURNING id, username, email

    `;

    const user = rows[0];


    const token = generateToken({ id: user.id, username: user.username });

    res.json({ token, user });

  } catch (err) {

    console.error(err);

    return res.status(400).json({ error: 'Username and password required' });
  }

  try {
    const rows = await sql`
      SELECT id, username, email, password_hash FROM users WHERE username = ${username}
    `;
    if (rows.length === 0) {
      return res.status(401).json({ error: 'Invalid credentials' });
    }

    const user = rows[0];
    const ok = await bcrypt.compare(password, user.password_hash);
    if (!ok) {
      return res.status(401).json({ error: 'Invalid credentials' });

    }




    const token = generateToken({ id: user.id, username: user.username });

    res.json({

  }

});




// ---- VERIFY TOKEN (optional, for auto‑login on refresh) ----

router.get('/me', async (req, res) => {

  const auth = req.headers.authorization;


  if (!auth?.startsWith('Bearer ')) {
  }

});



export default router;
  try {

    const payload = jwt.verify(auth.slice(7), JWT_SECRET);

