const express = require("express");
const app = express();

const userRoutes = require("./usersRoutes");

app.use(express.json());
app.get("/", (req, res) => {
  res.json({ message: "hello there" });
});
app.use("/users", userRoutes);

app.listen(5000, () => {
  console.log("server started on port 5000");
});
