function createPgStore(pool) {
  return {
    async getUserByUsuario(usuario) {
      const result = await pool.query(
        'SELECT id_usuario, nombre, usuario, contrasena, rol, telefono, created_at FROM usuarios WHERE lower(usuario) = lower($1) LIMIT 1',
        [usuario]
      );
      if (!result.rows[0]) return null;
      const row = result.rows[0];
      return {
        id: row.id_usuario,
        nombre: row.nombre,
        usuario: row.usuario,
        passwordHash: row.contrasena,
        rol: row.rol,
        telefono: row.telefono,
        createdAt: row.created_at
      };
    },
    async createUser(user) {
      await pool.query(
        'INSERT INTO usuarios (nombre, usuario, contrasena, rol, telefono) VALUES ($1, $2, $3, $4, $5)',
        [user.nombre, user.usuario, user.passwordHash, user.rol, user.telefono]
      );
      return user;
    }
  };
}

module.exports = { createPgStore };
