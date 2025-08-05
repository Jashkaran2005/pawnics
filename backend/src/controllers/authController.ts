import { Request, Response } from 'express';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { User, RegisterData, LoginData } from '../types';
import DatabaseManager from '../models/database';

export const register = async (req: Request, res: Response) => {
  try {
    const {
      shelter,
      firstname,
      lastname,
      sheltername,
      email,
      location,
      password,
      password_confirm
    }: RegisterData = req.body;

    // Validation
    if (!email || !password || !password_confirm || !shelter || !location) {
      return res.status(400).json({ error: 'All required fields must be provided' });
    }

    if (password !== password_confirm) {
      return res.status(400).json({ error: 'Passwords do not match' });
    }

    const db = DatabaseManager.getInstance();

    // Check if email already exists
    const existingUser = await db.get<User>('SELECT email FROM users WHERE email = ?', [email]);
    if (existingUser) {
      return res.status(400).json({ error: 'Email address already registered' });
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    // Insert user
    let sql: string;
    let data: any[];

    if (shelter === 'No') {
      sql = 'INSERT INTO users (shelter, firstname, lastname, email, location, hash) VALUES (?, ?, ?, ?, ?, ?)';
      data = [shelter, firstname, lastname, email, location, hashedPassword];
    } else {
      sql = 'INSERT INTO users (shelter, sheltername, email, location, hash) VALUES (?, ?, ?, ?, ?)';
      data = [shelter, sheltername, email, location, hashedPassword];
    }

    const result = await db.run(sql, data);

    res.status(201).json({ 
      message: 'User registered successfully',
      userId: result.lastID 
    });

  } catch (error) {
    console.error('Registration error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

export const login = async (req: Request, res: Response) => {
  try {
    const { email, password }: LoginData = req.body;

    if (!email || !password) {
      return res.status(400).json({ error: 'Email and password are required' });
    }

    const db = DatabaseManager.getInstance();

    // Get user by email
    const user = await db.get<User>('SELECT * FROM users WHERE email = ?', [email]);

    if (!user) {
      return res.status(401).json({ error: 'Invalid email and/or password' });
    }

    // Check password
    const isValidPassword = await bcrypt.compare(password, user.hash);

    if (!isValidPassword) {
      return res.status(401).json({ error: 'Invalid email and/or password' });
    }

    // Generate JWT token
    const token = jwt.sign(
      { userId: user.id },
      process.env.JWT_SECRET || 'fallback-secret',
      { expiresIn: '24h' }
    );

    // Get user display name
    let displayName: string;
    if (user.shelter === 'Yes') {
      displayName = user.sheltername || '';
    } else {
      displayName = `${user.firstname || ''} ${user.lastname || ''}`.trim();
    }

    // Get unread message count
    const unreadMessages = await db.query<{ count: number }>(
      'SELECT COUNT(thread_id) as count FROM messages WHERE read IS NULL AND sender != ?',
      [user.id]
    );

    res.json({
      token,
      user: {
        id: user.id,
        email: user.email,
        displayName,
        shelter: user.shelter,
        location: user.location,
        phone: user.phone,
        website: user.website,
        facebook: user.facebook,
        instagram: user.instagram,
        twitter: user.twitter
      },
      unreadMessages: unreadMessages[0]?.count || 0
    });

  } catch (error) {
    console.error('Login error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

export const logout = async (req: Request, res: Response) => {
  // With JWT, logout is handled client-side by removing the token
  res.json({ message: 'Logged out successfully' });
};

export const me = async (req: Request, res: Response) => {
  try {
    const user = req.user!;
    const db = DatabaseManager.getInstance();

    // Get user display name
    let displayName: string;
    if (user.shelter === 'Yes') {
      displayName = user.sheltername || '';
    } else {
      displayName = `${user.firstname || ''} ${user.lastname || ''}`.trim();
    }

    // Get unread message count
    const unreadMessages = await db.query<{ count: number }>(
      'SELECT COUNT(thread_id) as count FROM messages WHERE read IS NULL AND sender != ?',
      [user.id]
    );

    res.json({
      user: {
        id: user.id,
        email: user.email,
        displayName,
        shelter: user.shelter,
        location: user.location,
        phone: user.phone,
        website: user.website,
        facebook: user.facebook,
        instagram: user.instagram,
        twitter: user.twitter
      },
      unreadMessages: unreadMessages[0]?.count || 0
    });

  } catch (error) {
    console.error('Me endpoint error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};