const { readData, writeData } = require("./fileHandler");

const getAllUsers = () => readData();

const getUserById = (id) => {
  const users = readData();
  return users.find((user) => user.id === id);
};

const createUser = (user) => {
  const users = readData();
  users.push(user);
  writeData(users);
  return user;
};

const updateUser = (id, updatedData) => {
  const users = readData();
  const index = users.findIndex((u) => u.id === id);

  if (index === -1) return null;

  users[index] = { ...users[index], ...updatedData };
  writeData(users);
  return users[index];
};

const deleteUser = (id) => {
  const users = readData();
  const filtered = users.filter((u) => u.id !== id);

  if (users.length === filtered.length) return false;

  writeData(filtered);
  return true;
};

module.exports = {
  getAllUsers,
  getUserById,
  createUser,
  updateUser,
  deleteUser,
};
