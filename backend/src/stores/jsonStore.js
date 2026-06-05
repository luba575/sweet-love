const fs = require('fs/promises');

async function ensureFile(filePath) {
  try {
    await fs.access(filePath);
  } catch {
    await fs.writeFile(filePath, '[]');
  }
}

async function readUsers(filePath) {
  await ensureFile(filePath);
  const content = await fs.readFile(filePath, 'utf8');
  try {
    const data = JSON.parse(content);
    return Array.isArray(data) ? data : [];
  } catch {
    return [];
  }
}

async function writeUsers(filePath, users) {
  await fs.writeFile(filePath, JSON.stringify(users, null, 2));
}

function createJsonStore(filePath) {
  return {
    async getUserByUsuario(usuario) {
      const users = await readUsers(filePath);
      const target = usuario.trim().toLowerCase();
      return users.find((u) => u.usuario.toLowerCase() === target) || null;
    },
    async createUser(user) {
      const users = await readUsers(filePath);
      users.push(user);
      await writeUsers(filePath, users);
      return user;
    }
  };
}

module.exports = { createJsonStore };
