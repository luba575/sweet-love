const bcrypt = require('bcrypt');
const { randomUUID } = require('crypto');

const SALT_ROUNDS = 10;

function normalizeUsuario(usuario) {
  return usuario.trim().toLowerCase();
}

async function registerUser(store, payload) {
  const usuario = normalizeUsuario(payload.usuario);
  const existing = await store.getUserByUsuario(usuario);

  if (existing) {
    const error = new Error('El nombre de usuario ya está registrado.');
    error.status = 409;
    throw error;
  }

  const passwordHash = await bcrypt.hash(payload.contrasena, SALT_ROUNDS);
  const now = new Date().toISOString();

  const user = {
    id: randomUUID(),
    nombre: payload.nombre.trim(),
    usuario,
    passwordHash,
    rol: payload.rol,
    telefono: payload.telefono?.trim() || null,
    createdAt: now
  };

  await store.createUser(user);

  return {
    id: user.id,
    nombre: user.nombre,
    usuario: user.usuario,
    rol: user.rol,
    createdAt: user.createdAt
  };
}

async function loginUser(store, payload) {
  const usuario = normalizeUsuario(payload.usuario);
  const user = await store.getUserByUsuario(usuario);

  if (!user) {
    const error = new Error('Usuario o contraseña incorrectos.');
    error.status = 401;
    throw error;
  }

  const matches = await bcrypt.compare(payload.contrasena, user.passwordHash);

  if (!matches) {
    const error = new Error('Usuario o contraseña incorrectos.');
    error.status = 401;
    throw error;
  }

  return {
    id: user.id,
    nombre: user.nombre,
    usuario: user.usuario,
    rol: user.rol,
    createdAt: user.createdAt
  };
}

module.exports = { registerUser, loginUser };
