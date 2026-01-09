const express = require("express");
const app = express();
const PORT = 8080;

app.use(express.json());

// Middleware app.use() to log the method and url
app.use((req, res, next) => {
  console.log(`${req.method}: ${req.url}`);
  next();
});

// Created a get request to display the message
app.get("/", (req, res) => {
  res.send("Welcome to Express from Yash!");
});

app.listen(PORT, () => {
  console.log(`Example app listening at http://localhost:${PORT}`);
});

// POST Request collecting object and console logging it
app.post("/data", (req, res) => {
  const data = req.body;

  if (!data) {
    return res.status(400).json({
      success: false,
      message: "JSON Object not recieved",
    });
  }
  console.log(data);

  res.status(200).json({
    success: "true",
    message: "JSON Object recieved",
  });
});

// GET Request to display mock users
app.get("/users", (req, res) => {
  res.status(200).json({
    success: true,
    users: [
      {
        id: "1",
        name: "Yash Bhalerao",
        age: "23",
      },
      {
        id: "2",
        name: "Abhishek Dabekar",
        age: "24",
      },
      {
        id: "3",
        name: "Harshal Bhave",
        age: "24",
      },
    ],
  });
});

app.use((req, res) => {
  res.status(404).send("Invalid Route");
});

app.use((err, req, res, next) => {
  console.log(err.message);

  res.status(500).send("Something went wrong!");
});
