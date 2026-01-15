import express from 'express';
import cors from 'cors';
import mysql from 'mysql2/promise';
import multer from 'multer';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = 5000;

// ------------------ MIDDLEWARE ------------------
app.use(cors());
app.use(express.json());
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// ------------------ MYSQL POOL ------------------
const db = mysql.createPool({
  host: 'localhost',
  user: 'root',
  password: '',
  database: 'electronic',
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0
});

// ------------------ MULTER CONFIG ------------------
const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, path.join(__dirname, 'uploads')),
  filename: (req, file, cb) => {
    const uniqueName = Date.now() + '-' + Math.round(Math.random() * 1e9);
    cb(null, uniqueName + path.extname(file.originalname));
  }
});
const upload = multer({ storage });

// ------------------ ROOT ------------------
app.get('/', (req, res) => {
  res.json({
    message: 'API is running',
    endpoints: [
      '/products',
      '/login',
      '/register',
      '/admin/products',
      '/admin/orders',
      '/admin/users',
      '/admin/admins'
    ]
  });
});

// ------------------ AUTH ------------------
app.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body;
    // First check users table
    const [userRows] = await db.execute(
      'SELECT id, email, name, isAdmin FROM users WHERE email = ? AND password = ?',
      [email, password]
    );
    if (userRows.length) {
      return res.json(userRows[0]);
    }
    // If not found in users, check admin table
    const [adminRows] = await db.execute(
      'SELECT id, email, name FROM admin WHERE email = ? AND password = ?',
      [email, password]
    );
    if (adminRows.length) {
      return res.json({ ...adminRows[0], isAdmin: true });
    }
    // If not found in either, invalid credentials
    return res.status(401).json({ message: 'Invalid credentials' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Database error' });
  }
});

app.post('/register', async (req, res) => {
  try {
    const { email, password, name } = req.body;
    const [result] = await db.execute(
      'INSERT INTO users (email, password, name) VALUES (?, ?, ?)',
      [email, password, name]
    );
    res.json({ id: result.insertId, email, name });
  } catch (err) {
    if (err.code === 'ER_DUP_ENTRY') {
      res.status(400).json({ message: 'Email already registered' });
    } else {
      console.error(err);
      res.status(500).json({ message: 'Database error' });
    }
  }
});

// ------------------ PRODUCTS ------------------
app.get('/products', async (req, res) => {
  try {
    const [rows] = await db.execute('SELECT * FROM products');
    res.json(rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Database error' });
  }
});

// ------------------ ADMIN PRODUCTS ------------------
app.get('/admin/products', async (req, res) => {
  try {
    const [rows] = await db.execute('SELECT * FROM products');
    res.json(rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Database error' });
  }
});

app.post('/admin/products', async (req, res) => {
  try {
    const { name, price, brand, category, ram, storage, cpu, description, image } = req.body;
    const [result] = await db.execute(
      'INSERT INTO products (name, price, brand, category, ram, storage, cpu, description, image) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)',
      [name, price, brand, category, ram, storage, cpu, description, image]
    );
    const [rows] = await db.execute('SELECT * FROM products WHERE id = ?', [result.insertId]);
    res.json(rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Database error' });
  }
});

app.delete('/admin/products/:id', async (req, res) => {
  try {
    await db.execute('DELETE FROM products WHERE id = ?', [req.params.id]);
    res.json({ ok: true });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Database error' });
  }
});

// ------------------ IMAGE UPLOAD ------------------
app.post('/upload', upload.single('image'), (req, res) => {
  if (!req.file) return res.status(400).json({ message: 'No file uploaded' });
  const imageUrl = `/uploads/${req.file.filename}`;
  res.json({ imageUrl });
});

// ------------------ ORDERS ------------------
app.get('/admin/orders', async (req, res) => {
  try {
    const [rows] = await db.execute('SELECT * FROM orders ORDER BY created_at DESC');
    res.json(rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Database error' });
  }
});

app.put('/admin/orders/:id', async (req, res) => {
  try {
    const { status } = req.body;
    await db.execute('UPDATE orders SET status = ? WHERE id = ?', [status, req.params.id]);
    res.json({ ok: true });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Database error' });
  }
});

app.post('/order', async (req, res) => {
  try {
    const { user_id, name, address, payment, total } = req.body;
    await db.execute(
      'INSERT INTO orders (user_id, name, address, payment, total) VALUES (?, ?, ?, ?, ?)',
      [user_id, name, address, payment, total]
    );
    res.json({ ok: true });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Database error' });
  }
});

// ------------------ ADMIN ADMINS ------------------
app.get('/admin/admins', async (req, res) => {
  try {
    const [rows] = await db.execute('SELECT id, email, name FROM admin');
    res.json(rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Database error' });
  }
});

app.post('/admin/admins', async (req, res) => {
  try {
    const { email, password, name } = req.body;
    const [result] = await db.execute(
      'INSERT INTO admin (email, password, name) VALUES (?, ?, ?)',
      [email, password, name]
    );
    const [rows] = await db.execute('SELECT id, email, name FROM admin WHERE id = ?', [result.insertId]);
    res.json(rows[0]);
  } catch (err) {
    if (err.code === 'ER_DUP_ENTRY') {
      res.status(400).json({ message: 'Email already registered' });
    } else {
      console.error(err);
      res.status(500).json({ message: 'Database error' });
    }
  }
});

app.put('/admin/admins/:id', async (req, res) => {
  try {
    const { name, email } = req.body;
    const adminId = req.params.id;

    // Optional: check for email duplication
    const [existing] = await db.execute('SELECT id FROM admin WHERE email = ? AND id != ?', [email, adminId]);
    if (existing.length > 0) {
      return res.status(400).json({ message: 'Email already used by another admin' });
    }

    await db.execute('UPDATE admin SET name = ?, email = ? WHERE id = ?', [name, email, adminId]);
    const [updated] = await db.execute('SELECT id, name, email FROM admin WHERE id = ?', [adminId]);

    res.json(updated[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Database error' });
  }
});

app.delete('/admin/admins/:id', async (req, res) => {
  try {
    await db.execute('DELETE FROM admin WHERE id = ?', [req.params.id]);
    res.json({ ok: true });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Database error' });
  }
});

// ------------------ ADMIN USERS ------------------
app.get('/admin/users', async (req, res) => {
  try {
    const [rows] = await db.execute('SELECT id, email, name FROM users');
    res.json(rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Database error' });
  }
});
// Update user (admin)
app.put('/admin/users/:id', async (req, res) => {
  try {
    const { name, email } = req.body;
    const userId = req.params.id;

    // Optional: check for email duplication
    const [existing] = await db.execute('SELECT id FROM users WHERE email = ? AND id != ?', [email, userId]);
    if (existing.length > 0) {
      return res.status(400).json({ message: 'Email already used by another user' });
    }

    await db.execute('UPDATE users SET name = ?, email = ? WHERE id = ?', [name, email, userId]);
    const [updated] = await db.execute('SELECT id, name, email FROM users WHERE id = ?', [userId]);

    res.json(updated[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Database error' });
  }
});


app.listen(PORT, () => console.log(`API running at http://localhost:${PORT}`));
