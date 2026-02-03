CREATE DATABASE IF NOT EXISTS pruebaparcial2ederandrade_db;
USE pruebaparcial2ederandrade_db;

CREATE TABLE IF NOT EXISTS usuarios (
  id CHAR(36) PRIMARY KEY,
  nombre VARCHAR(120) NOT NULL,
  email VARCHAR(160) NOT NULL UNIQUE,
  capital_disponible DECIMAL(10,2) NOT NULL
);

CREATE TABLE IF NOT EXISTS productos_financieros (
  id CHAR(36) PRIMARY KEY,
  nombre VARCHAR(140) NOT NULL,
  descripcion TEXT NOT NULL,
  costo DECIMAL(10,2) NOT NULL,
  porcentaje_retorno DECIMAL(5,2) NOT NULL,
  activo BOOLEAN NOT NULL DEFAULT TRUE
);

CREATE TABLE IF NOT EXISTS simulaciones (
  id CHAR(36) PRIMARY KEY,
  usuario_id CHAR(36) NOT NULL,
  fecha_simulacion TIMESTAMP NOT NULL,
  capital_disponible DECIMAL(10,2) NOT NULL,
  ganancia_total DECIMAL(10,2) NOT NULL,
  costo_total DECIMAL(10,2) NOT NULL,
  capital_restante DECIMAL(10,2) NOT NULL,
  retorno_total_porcentaje DECIMAL(6,2) NOT NULL,
  CONSTRAINT fk_sim_usuario FOREIGN KEY (usuario_id) REFERENCES usuarios(id) ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS simulacion_items (
  id INT AUTO_INCREMENT PRIMARY KEY,
  simulacion_id CHAR(36) NOT NULL,
  nombre VARCHAR(140) NOT NULL,
  precio DECIMAL(10,2) NOT NULL,
  porcentaje_ganancia DECIMAL(5,2) NOT NULL,
  ganancia_esperada DECIMAL(10,2) NOT NULL,
  CONSTRAINT fk_item_sim FOREIGN KEY (simulacion_id) REFERENCES simulaciones(id) ON DELETE CASCADE
);
