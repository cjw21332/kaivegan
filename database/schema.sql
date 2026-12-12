-- Kai-Vegan POS schema for XAMPP MySQL/MariaDB. Safe to re-run: it keeps existing orders.
CREATE DATABASE IF NOT EXISTS Kaivegan CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE Kaivegan;

CREATE TABLE IF NOT EXISTS products (
  id          INT AUTO_INCREMENT PRIMARY KEY,
  code        VARCHAR(40)  NOT NULL UNIQUE,
  name        VARCHAR(80)  NOT NULL,
  category    ENUM('pizza','gulay','addon','drink') NOT NULL,
  description VARCHAR(160) NOT NULL DEFAULT '',
  price       DECIMAL(10,2) NOT NULL CHECK (price >= 0),
  active      TINYINT(1)   NOT NULL DEFAULT 1,
  sort_order  INT          NOT NULL DEFAULT 0
);

CREATE TABLE IF NOT EXISTS transactions (
  id                 INT AUTO_INCREMENT PRIMARY KEY,
  transaction_number VARCHAR(40) NULL UNIQUE,
  order_type         ENUM('dine_in','take_out') NOT NULL,
  total_price        DECIMAL(10,2) NOT NULL,
  amount_paid        DECIMAL(10,2) NOT NULL,
  cash_change        DECIMAL(10,2) NOT NULL,
  created_at         DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  INDEX (created_at)
);

CREATE TABLE IF NOT EXISTS transaction_items (
  id             INT AUTO_INCREMENT PRIMARY KEY,
  transaction_id INT NOT NULL,
  product_id     INT NOT NULL,
  product_name   VARCHAR(80) NOT NULL,   -- snapshot, so old receipts survive menu edits
  unit_price     DECIMAL(10,2) NOT NULL,
  quantity       INT NOT NULL CHECK (quantity > 0),
  line_total     DECIMAL(10,2) NOT NULL,
  FOREIGN KEY (transaction_id) REFERENCES transactions(id) ON DELETE CASCADE,
  FOREIGN KEY (product_id) REFERENCES products(id)
);

-- Menu and prices taken from the original VB.NET productPrices dictionary.
INSERT INTO products (code, name, category, description, price, sort_order) VALUES
  ('Margherita',      'Margherita',        'pizza', 'Tomato, basil and cashew mozzarella',         220, 1),
  ('VeggieSupreme',   'Veggie Supreme',    'pizza', 'Loaded with peppers, onions and olives',      220, 2),
  ('MushroomDelight', 'Mushroom Delight',  'pizza', 'Roasted mushrooms and garlic oil',            220, 3),
  ('GreenGarden',     'Green Garden',      'pizza', 'Spinach, cherry tomatoes and pesto',          200, 4),
  ('Quinoa',          'Quinoa',            'gulay', 'Quinoa bowl with greens and citrus dressing', 190, 5),
  ('Hummus',          'Hummus',            'gulay', 'Chickpea hummus with pita and veggies',       190, 6),
  ('Tempeh',          'Tempeh',            'gulay', 'Tempeh skewers with peanut sauce',            190, 7),
  ('DriedFruit',      'Dried Fruit',       'gulay', 'Dried apricots and mixed dried fruit',        190, 8),
  ('VeganCheese',     'Vegan Cheese',      'addon', 'Extra plant-based cheese',                     20, 9),
  ('Olives',          'Olives',            'addon', 'Green and black olives',                       20, 10),
  ('BellPeppers',     'Bell Peppers',      'addon', 'Fresh bell peppers',                           20, 11),
  ('Mushrooms',       'Mushrooms',         'addon', 'Sauteed mushrooms',                            20, 12),
  ('OrangeJuice',     'Orange Juice',      'drink', '12 oz.',                                       15, 13),
  ('AppleJuice',      'Apple Juice',       'drink', '12 oz.',                                       15, 14),
  ('MixedBerryJuice', 'Mixed Berry Juice', 'drink', '12 oz.',                                       15, 15)
ON DUPLICATE KEY UPDATE code = code;
