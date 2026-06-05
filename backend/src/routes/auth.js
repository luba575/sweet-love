const express = require('express');
const { registerUser, loginUser } = require('../services/userService');

const ROLES_VALIDOS = ['administrador', 'vendedor'];

function validateRegister(payload) {
  if (!payload.nombre || payload.nombre.trim().length < 2) {
    return 'Nombre requerido (mínimo 2 caracteres).';
  }
  if (!payload.usuario || payload.usuario.trim().length < 3) {
    return 'Usuario requerido (mínimo 3 caracteres).';
  }
  if (!payload.contrasena || payload.contrasena.length < 6) {
    return 'Contraseña mínima de 6 caracteres.';
  }
  if (!payload.rol || !ROLES_VALIDOS.includes(payload.rol)) {
    return 'Rol inválido. Usa "administrador" o "vendedor".';
  }
  return null;
}

function validateLogin(payload) {
  if (!payload.usuario || payload.usuario.trim().length < 3) {
    return 'Usuario requerido.';
  }
  if (!payload.contrasena) {
    return 'Contraseña requerida.';
  }
  return null;
}

function createAuthRouter(store) {
  const router = express.Router();

  router.post('/register', async (req, res, next) => {
    try {
      const error = validateRegister(req.body || {});
      if (error) return res.status(400).json({ message: error });

      const user = await registerUser(store, req.body);
      return res.status(201).json({ message: 'Cuenta creada correctamente.', user });
    } catch (err) {
      return next(err);
    }
  });

  router.post('/login', async (req, res, next) => {
    try {
      const error = validateLogin(req.body || {});
      if (error) return res.status(400).json({ message: error });

      const user = await loginUser(store, req.body);
      return res.status(200).json({ message: 'Acceso correcto.', user });
    } catch (err) {
      return next(err);
    }
  });

  return router;
}

module.exports = { createAuthRouter };
