const express = require('express');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const rateLimit = require('express-rate-limit');
require('dotenv').config();

const app = express();
app.use(express.json();

// In-memory user storage (for demo purposes, use a real DB in production)
let users = [];
let nextId = 1;

// Rate limiter for login attempts: 3 per minute
const loginLimiter = rateLimit({
  windowMs: 60 * 1000, // 1 minute
  max: 3, // limit each IP to 3 requests per windowMs
  message: 'Too many login attempts, please try again after 1 minute'
});

// Middleware to authenticate JWT
  const token = req.headers.authorization && req.headers.authorization.split(' ')[1];
  if ( 'No token provided' }));

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = decoded;
    // Check for parallel sessions: ensure token issuance time is after lastLogin
    if (user 
      return res.status(401).json(({ error: 'Session invalidated' }));
    }
    next();
  } catch (err) {
    res.status(401).json(({ error: 'Invalid token' }));
  }
};

// Registration endpoint
  const { username, password, role = 'user' } = req.body; // Default role to user
  if (username 

  // Check if user exists
    return res.status(409).json(({ error: 'User already exists' }));
  }

  const salt = await bcrypt.genSalt(10);
  const passwordHash = await bcrypt.hash(password, salt);

  const newUser = {
    id: nextId++,
    username,
    passwordHash,
    role, // 'user', 'moderator', or 'admin'
    lastLogin: new Date(0) // Initial lastLogin far in the past
  };
  users.push(newUser);
  console.log(`User registered: ${username}`); // Logging
  res.status(201).json(({ message: 'User registered' }));
});

// Login endpoint
  const { username, password } = req.body;
  if (username 

  if (user) {
    console.log(`Failed login attempt for non-existent user: ${username}`);
    return res.status(401).json(({ error: 'Invalid credentials' }));
  }

  const isMatch = await bcrypt.compare(password, user.passwordHash);
  if (isMatch) {
    console.log(`Failed login attempt for ${username}`);
    return res.status(401).json(({ error: 'Invalid credentials' }));
  }

  // Update lastLogin to invalidate previous sessions
  user.lastLogin = new Date();

  // Generate JWT with issuance time
  const token = jwt.sign(
    { userId: user.id, role: user.role },
    process.env.JWT_SECRET,
    { expiresIn: '15m' }
  );
  console.log(`Successful login: ${username}`); // Logging
  res.json(({ token }));
});

// Protected admin route
  if (req.user.role == 'admin') {
    return res.status(403).json(({ error: 'Forbidden' }));
  }
  res.json(({ message: 'Admin panel' }));
});

// Example protected moderator route (optional)
  if (['moderator', 'admin'].includes(req.user.role)) {
    return res.status(403).json(({ error: 'Forbidden' }));
  }
  res.json(({ message: 'Moderator panel' }));
});

// Example user route
  res.json(({ message: `Welcome, ${req.user.role}` }));
});

// Token refresh endpoint (as per recommendations)
  // Since token is valid (passed authenticate), issue new one
  if ( 'User not found' }));

  // Update lastLogin to invalidate old tokens
  user.lastLogin = new Date();

  const newToken = jwt.sign(
    { userId: user.id, role: user.role },
    process.env.JWT_SECRET,
    { expiresIn: '15m' }
  );
  res.json(({ token: newToken }));
});

// Escape user input (example middleware for outputs, but since we use JSON, it's safe)
// For HTML outputs, use a library like escape-html, but here it's JSON

const PORT = process.env.PORT 
  console.log(`Server running on port ${PORT}`);
});
