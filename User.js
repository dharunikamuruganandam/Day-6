const nano = require('nano');
require('dotenv').config();

const couch = nano(process.env.COUCH_URL);
const db = couch.db.use(process.env.COUCH_DB);

// Create user
const createUser = async (user) => {
  return await db.insert(user);
};

// Find by username
const findByUsername = async (username) => {
  const result = await db.find({
    selector: { username, type: 'user' }
  });
  return result.docs[0];
};

// Find all users
const findAll = async () => {
  const result = await db.find({
    selector: { type: 'user' }
  });
  return result.docs;
};

// Find by ID
const findById = async (id) => {
  return await db.get(id);
};

// Update user
const updateUser = async (id, data) => {
  const user = await db.get(id);
  const updated = { ...user, ...data, updatedAt: new Date() };
  return await db.insert(updated);
};

// Delete user
const deleteUser = async (id) => {
  const user = await db.get(id);
  return await db.destroy(user._id, user._rev);
};

module.exports = {
  createUser,
  findByUsername,
  findAll,
  findById,
  updateUser,
  deleteUser
};
