"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.me = exports.logout = exports.login = exports.register = void 0;
const bcryptjs_1 = __importDefault(require("bcryptjs"));
const jsonwebtoken_1 = __importDefault(require("jsonwebtoken"));
const database_1 = __importDefault(require("../models/database"));
const register = async (req, res) => {
    try {
        const { shelter, firstname, lastname, sheltername, email, location, password, password_confirm } = req.body;
        if (!email || !password || !password_confirm || !shelter || !location) {
            return res.status(400).json({ error: 'All required fields must be provided' });
        }
        if (password !== password_confirm) {
            return res.status(400).json({ error: 'Passwords do not match' });
        }
        const db = database_1.default.getInstance();
        const existingUser = await db.get('SELECT email FROM users WHERE email = ?', [email]);
        if (existingUser) {
            return res.status(400).json({ error: 'Email address already registered' });
        }
        const hashedPassword = await bcryptjs_1.default.hash(password, 10);
        let sql;
        let data;
        if (shelter === 'No') {
            sql = 'INSERT INTO users (shelter, firstname, lastname, email, location, hash) VALUES (?, ?, ?, ?, ?, ?)';
            data = [shelter, firstname, lastname, email, location, hashedPassword];
        }
        else {
            sql = 'INSERT INTO users (shelter, sheltername, email, location, hash) VALUES (?, ?, ?, ?, ?)';
            data = [shelter, sheltername, email, location, hashedPassword];
        }
        const result = await db.run(sql, data);
        res.status(201).json({
            message: 'User registered successfully',
            userId: result.lastID
        });
    }
    catch (error) {
        console.error('Registration error:', error);
        res.status(500).json({ error: 'Internal server error' });
    }
};
exports.register = register;
const login = async (req, res) => {
    try {
        const { email, password } = req.body;
        if (!email || !password) {
            return res.status(400).json({ error: 'Email and password are required' });
        }
        const db = database_1.default.getInstance();
        const user = await db.get('SELECT * FROM users WHERE email = ?', [email]);
        if (!user) {
            return res.status(401).json({ error: 'Invalid email and/or password' });
        }
        const isValidPassword = await bcryptjs_1.default.compare(password, user.hash);
        if (!isValidPassword) {
            return res.status(401).json({ error: 'Invalid email and/or password' });
        }
        const token = jsonwebtoken_1.default.sign({ userId: user.id }, process.env.JWT_SECRET || 'fallback-secret', { expiresIn: '24h' });
        let displayName;
        if (user.shelter === 'Yes') {
            displayName = user.sheltername || '';
        }
        else {
            displayName = `${user.firstname || ''} ${user.lastname || ''}`.trim();
        }
        const unreadMessages = await db.query('SELECT COUNT(thread_id) as count FROM messages WHERE read IS NULL AND sender != ?', [user.id]);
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
    }
    catch (error) {
        console.error('Login error:', error);
        res.status(500).json({ error: 'Internal server error' });
    }
};
exports.login = login;
const logout = async (req, res) => {
    res.json({ message: 'Logged out successfully' });
};
exports.logout = logout;
const me = async (req, res) => {
    try {
        const user = req.user;
        const db = database_1.default.getInstance();
        let displayName;
        if (user.shelter === 'Yes') {
            displayName = user.sheltername || '';
        }
        else {
            displayName = `${user.firstname || ''} ${user.lastname || ''}`.trim();
        }
        const unreadMessages = await db.query('SELECT COUNT(thread_id) as count FROM messages WHERE read IS NULL AND sender != ?', [user.id]);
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
    }
    catch (error) {
        console.error('Me endpoint error:', error);
        res.status(500).json({ error: 'Internal server error' });
    }
};
exports.me = me;
//# sourceMappingURL=authController.js.map