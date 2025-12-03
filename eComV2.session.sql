CREATE DATABASE IF NOT EXISTS eComV2;
USE eComV2;

CREATE TABLE IF NOT EXISTS users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  email VARCHAR(255) UNIQUE NOT NULL,
  password_hash VARCHAR(255) NOT NULL,
  display_name VARCHAR(80),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS products (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  description TEXT,
  price_cents INT NOT NULL,
  product_type ENUM('single','booster','graded','bundle') NOT NULL,
  image_url VARCHAR(512),
  hp INT, attack INT, defense INT,
  rarity VARCHAR(50),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS collections (
  id INT AUTO_INCREMENT PRIMARY KEY,
  user_id INT NOT NULL,
  product_id INT NOT NULL,
  acquired_via ENUM('starter','purchase','admin','other') NOT NULL,
  acquired_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(id),
  FOREIGN KEY (product_id) REFERENCES products(id)
);




USE eComV2;

INSERT INTO users (email, password_hash, display_name)
VALUES ('ash@example.com', '$2b$10$placeholderhash', 'Ash')
ON DUPLICATE KEY UPDATE email=email;

INSERT INTO products (name, description, price_cents, product_type, image_url, hp, attack, defense, rarity) VALUES
('Bulbasaur','Seed Pokémon card', 799,'single','https://images.pokemontcg.io/base1/44_hires.png',45,49,49,'starter'),
('Charmander','Lizard Pokémon card', 899,'single','https://images.pokemontcg.io/base1/46_hires.png',39,52,43,'starter'),
('Squirtle','Tiny Turtle card', 899,'single','https://images.pokemontcg.io/base1/63_hires.png',44,48,65,'starter'),
('Pikachu','Mouse Pokémon card', 1299,'single','https://images.pokemontcg.io/base1/58_hires.png',35,55,40,'common'),
('Booster Pack (Kanto)','Random 10 cards', 3999,'booster','https://dummyimage.com/600x400/eeeeee/000000&text=Booster',NULL,NULL,NULL,'common'),
('Graded Charizard (9.0)','Slabbed holo', 99999,'graded','https://dummyimage.com/600x400/000/fff&text=Charizard+9.0',78,84,78,'rare');
-- add 6+ more to reach 12+
