const express = require("express");

const app = express();

app.use(express.json());

let users = [];
let products = [];

app.use((req, res, next) => {
  console.log("Middleware is Running");
  next();
});
app.get("/", (req, res) => {
  res.send("Express server is running");
  res.end();
});

app.get("/about", (req, res) => {
  res.send("This is about page");
  res.end();
});

app.get("/contact", (req, res) => {
  res.send("THis is contact page");
  res.end();
});

app.get("/users", (req, res) => {
  res.send(users);
});

app.post("/users", (req, res) => {
  const { name } = req.body; //req name
  //push user

  users.push({ id: users.length + 1, name });

  res.status(201).json({
    message: "User Created",
    users,
  });
});

app.put("/users/:id", (req, res) => {
  const { id } = req.params; //get id
  const { name } = req.body; //get user

  //find user

  const user = users.find((u) => u.id === parseInt(id));

  if (!user) {
    return res.status(404).json({
      message: "user not found",
    });
  }

  user.name = name;

  res.json({
    message: "user updated successfully",
    user,
  });
});

app.delete("/users/:id", (req, res) => {
  const { id } = req.params;

  const index = users.find((u) => u.name === parseInt(id));

  if (index === -1) {
    return res.status(404).json({
      message: "user not found",
    });
  }

  const deletedUser = users.splice(index, 1);

  res.json({
    message: "user deleted Successfully",
    deletedUser,
    users,
  });
});

app.get("/products", (req, res) => {
  res.send(products);
});

app.post("/products", (req, res) => {
  const { productName, price } = req.body;

  products.push({ id: products.length + 1, productName, price });

  res.status(200).json({
    message: "product  added",
    productName,
    price,
  });
});

app.put("/products/:id", (req, res) => {
  const { id } = req.params;
  const { productName, price } = req.body;

  const product = products.find((p) => p.id === parseInt(id));

  if (!product) {
    return res.status(404).json({
      message: "product not found",
    });
  }
  product.productName = productName;
  product.price = price;

  res.json({
    message: "product updated successfully",
    product,
  });
});

app.delete("/products/:id", (req, res) => {
  const { id } = req.params;

  const index = products.find((p) => p.id === parseInt(id));

  if (index === -1) {
    res.status(404).json({
      message: "product not found",
    });
  }
  const deletedProduct = products.splice(index, 1);

  res.status(201).json({
    message: "product deleted successfully",
    products,
    deletedProduct,
  });
});

app.listen(8000, () => {
  console.log("Server is running at port 8000");
});
