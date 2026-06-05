-- Sistema Sweet Love — Dulce Tentación
-- Diccionario de Datos completo

CREATE TABLE IF NOT EXISTS usuarios (
  id_usuario  SERIAL PRIMARY KEY,
  nombre      VARCHAR(100) NOT NULL,
  usuario     VARCHAR(50)  NOT NULL UNIQUE,
  contrasena  VARCHAR(100) NOT NULL,
  rol         VARCHAR(20)  NOT NULL,
  telefono    VARCHAR(15)
);

CREATE TABLE IF NOT EXISTS categorias (
  id_categoria      SERIAL PRIMARY KEY,
  nombre_categoria  VARCHAR(50)  NOT NULL UNIQUE,
  descripcion       VARCHAR(150)
);

CREATE TABLE IF NOT EXISTS productos (
  id_producto      SERIAL PRIMARY KEY,
  nombre_producto  VARCHAR(100)   NOT NULL,
  categoria        VARCHAR(50)    NOT NULL,
  precio           DECIMAL(10,2)  NOT NULL,
  stock            INT            NOT NULL DEFAULT 0,
  descripcion      VARCHAR(250),
  estado           VARCHAR(20)    NOT NULL DEFAULT 'activo'
);

CREATE TABLE IF NOT EXISTS ventas (
  id_venta     SERIAL PRIMARY KEY,
  fecha_venta  DATE           NOT NULL DEFAULT CURRENT_DATE,
  total        DECIMAL(10,2)  NOT NULL,
  pago_cliente DECIMAL(10,2)  NOT NULL,
  cambio       DECIMAL(10,2)  NOT NULL,
  id_usuario   INT            NOT NULL REFERENCES usuarios(id_usuario)
);

CREATE TABLE IF NOT EXISTS detalle_venta (
  id_detalle  SERIAL PRIMARY KEY,
  id_venta    INT           NOT NULL REFERENCES ventas(id_venta),
  id_producto INT           NOT NULL REFERENCES productos(id_producto),
  cantidad    INT           NOT NULL,
  subtotal    DECIMAL(10,2) NOT NULL
);

CREATE TABLE IF NOT EXISTS devoluciones (
  id_devolucion    SERIAL PRIMARY KEY,
  fecha_devolucion DATE         NOT NULL DEFAULT CURRENT_DATE,
  motivo           VARCHAR(255) NOT NULL,
  id_venta         INT          NOT NULL REFERENCES ventas(id_venta)
);

CREATE TABLE IF NOT EXISTS inventario (
  id_inventario        SERIAL PRIMARY KEY,
  id_producto          INT  NOT NULL REFERENCES productos(id_producto),
  cantidad_existencia  INT  NOT NULL DEFAULT 0,
  fecha_actualizacion  DATE NOT NULL DEFAULT CURRENT_DATE
);
