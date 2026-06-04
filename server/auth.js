import express from 'express';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { sql } from './db.js';


const router = express.Router();

const JWT_SECRET = process.env.JWT_SECRET;



if (!JWT_SECRET) {

  console.error('JWT_SECRET environment variable is not set');

  // Avoid crashing the process; routes will return a clear error.

}



/**

 * Generate a JWT for a user payload.

 * @param {{id: number, username: string}} payload

 * @returns {string}

 */

function generateToken(payload) {

  return jwt.sign(payload, JWT_SECRET, { expiresIn: '7d' });

}



/**

 * Common error response for server errors.

 * @param {express.Response} res

 */

function serverError(res) {
      RETURNING id, username, email

    `;

    const user = rows[0];


    const token = generateToken({ id: user.id, username: user.username });

    res.json({ token, user });

  } catch (err) {

    console.error(err);


    serverError(res);

  }

});



    }

    const user = rows[0];
    const ok = await bcrypt.compare(password, user.password_hash);
    if (!ok) {
      return res.status(401).json({ error: 'Invalid credentials' });

    }




    const token = generateToken({ id: user.id, username: user.username });

    res.json({

      token,

      user: { id: user.id, username: user.username, email: user.email }

    });

  } catch (err) {

    console.error(err);


    serverError(res);

  }

});



// ---- VERIFY TOKEN (optional, for auto-login on refresh) ----

router.get('/me', async (req, res) => {

  const auth = req.headers.authorization;


  if (!auth?.startsWith('Bearer ')) {

    return res.status(401).json({ error: 'No token' });

  }



  try {

    const payload = jwt.verify(auth.slice(7), JWT_SECRET);
