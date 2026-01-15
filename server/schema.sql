-- Create database
CREATE DATABASE IF NOT EXISTS electronic;
USE electronic;

-- Create users table
CREATE TABLE IF NOT EXISTS users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  email VARCHAR(255) UNIQUE NOT NULL,
  password VARCHAR(255) NOT NULL,
  name VARCHAR(255) NOT NULL,
  isAdmin BOOLEAN DEFAULT FALSE
);
-- Create products table
CREATE TABLE IF NOT EXISTS products (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  price DECIMAL(10,2) NOT NULL,
  brand VARCHAR(255),
  category VARCHAR(255),
  ram VARCHAR(255),
  storage VARCHAR(255),
  cpu VARCHAR(255),
  description TEXT,
  image VARCHAR(500)
);

-- Create orders table
CREATE TABLE IF NOT EXISTS orders (
  id INT AUTO_INCREMENT PRIMARY KEY,
  user_id INT,
  name VARCHAR(255) NOT NULL,
  address TEXT NOT NULL,
  payment VARCHAR(255) NOT NULL,
  total DECIMAL(10,2) NOT NULL,
  status VARCHAR(50) DEFAULT 'pending',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(id)
);

-- Create admin table
CREATE TABLE IF NOT EXISTS admin (
  id INT AUTO_INCREMENT PRIMARY KEY,
  email VARCHAR(255) UNIQUE NOT NULL,
  password VARCHAR(255) NOT NULL,
  name VARCHAR(255) NOT NULL
);
-- Insert sample data
INSERT INTO users (email, password, name, isAdmin) VALUES
('test@example.com', 'password', 'Test User', true);

INSERT INTO products (name, price, brand, category, ram, storage, cpu, description, image) VALUES
('iPhone 15 Pro', 1200.00, 'Apple', 'Phone', '8GB', '256GB', 'A17', 'Latest Apple flagship.', 'https://via.placeholder.com/300'),
('Samsung S24', 980.00, 'Samsung', 'Phone', '12GB', '256GB', 'Snapdragon', 'Premium Android phone.', 'https://via.placeholder.com/300');

INSERT INTO admin (email, password, name) VALUES
('admin@example.com', 'password', 'Admin User');
