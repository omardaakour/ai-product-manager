const express = require("express");

const proposalRoutes = require("./routes/proposalRoutes");
const app = express();

app.use(express.json());

app.use("/api/proposals", proposalRoutes);
const port = 5000;

app.get("/", (req, res) => {
  res.send("Server is working test1");
});

app.listen(port, () => {
  console.log("Server running on port 5000");
});
