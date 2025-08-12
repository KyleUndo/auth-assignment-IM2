const express = require("express");
const cookieParser = require("cookie-parser");
const jwt = require("jsonwebtoken");

const routes = require("./routes/index.routes");

const app = express();
app.use(cookieParser());
app.use(express.json());
app.use("/api", routes);

app.get("/get-cookie-token", (req, res) => {
  console.log(req.cookies);
  const { token } = req.cookies;
  console.log("/get-cookie-token", token);
});

app.get("/verify-token", (req, res) => {
  const { token } = req.cookies;
  jwt.verify(token, "secret-key-101", (err, decoded) => {
    if (err) return res.status(400).json(err);

    return res.status(200).json(decoded);
  });
});

const PORT = 5000;
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
