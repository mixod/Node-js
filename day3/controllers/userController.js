let users = [];

exports.getUser = (req, res) => {
  res.json(users);
};

exports.createUser = (req, res) => {
  const { name, phone } = req.body;

  if (!name) {
    res.status(400).json({
      message: "name required",
    });
  }

  if (!phone) {
    res.status(400).json({
      message: "phone required",
    });
  }

  const user = { id: users.length + 1, name, phone };
  users.push(user);

  res.status(201).json({
    message: "user added successfully ",
    user,
  });
};

exports.updateUser = (req, res) => {
  const { id } = req.params;
  const { name, phone } = req.body;

  const user = users.find((u) => u.id === parseInt(id));

  if (!user) {
    res.status(404).json({
      message: "user not found",
    });
  }
  user.name = name;
  user.phone = phone;

  res.json(201).json({
    message: "user updated successfully",
    user,
  });
};

exports.deleteUser = (req, res) => {
  const { id } = req.params;
  const index = users.findIndex((u) => u.id === parseInt(id));
  if (index === -1) {
    res.status(404).json({ message: "User not found" });
  }
  const deletedUser = users.splice(index, 1);

  res.json({ message: "User deleted", deletedUser, users });
};
