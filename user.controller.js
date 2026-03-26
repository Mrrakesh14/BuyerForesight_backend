const { v4: uuidv4 } = require("uuid");
const userModel = require("./userModel");

// GET /users
exports.getUsers = (req, res) => {
  let users = userModel.getAllUsers();

  const { search, sort, order } = req.query;

  // 🔍 Search
  if (search) {
    users = users.filter((u) =>
      u.name.toLowerCase().includes(search.toLowerCase()),
    );
  }

  // 🔃 Sort
  if (sort) {
    users.sort((a, b) => {
      if (order === "desc") return b[sort].localeCompare(a[sort]);
      return a[sort].localeCompare(b[sort]);
    });
  }

  res.json(users);
};

// GET /users/:id
exports.getUser = (req, res) => {
  const user = userModel.getUserById(req.params.id);
  if (!user) return res.status(404).json({ message: "User not found" });

  res.json(user);
};

// POST /users
exports.createUser = (req, res) => {
  const { name, email } = req.body;

  if (!name || !email) {
    return res.status(400).json({ message: "Name and Email required" });
  }

  const newUser = {
    id: uuidv4(),
    name,
    email,
  };

  const user = userModel.createUser(newUser);
  res.status(201).json(user);
};

// PUT /users/:id
exports.updateUser = (req, res) => {
  const updated = userModel.updateUser(req.params.id, req.body);

  if (!updated) {
    return res.status(404).json({ message: "User not found" });
  }

  res.json(updated);
};

// DELETE /users/:id
exports.deleteUser = (req, res) => {
  const success = userModel.deleteUser(req.params.id);

  if (!success) {
    return res.status(404).json({ message: "User not found" });
  }

  res.json({ message: "User deleted successfully" });
};
