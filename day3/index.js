const express = require("express");
const app = express();

app.use(express.json());

app.use((req, res, next) => {
  console.log("Middleware is running");
  next();
});

const userRoutes = require("./routes/userRoutes");
app.use("/users", userRoutes);

const PORT = 8000;
app.listen(PORT, () => console.log(`server running at ${PORT}`));
