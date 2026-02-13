import { checkConnectionDB } from "./DB/connectionDB.js";
import configServices from "./config/config.services.js";
import express from "express";
import { UserModel } from "./models/user.model.js";
import { userRouter } from "./modules/users/users.controllers.js";
const app = express();
const port = 3000;
import { randomBytes } from 'crypto';
import { noteRouter } from "./modules/notes/notes.controllers.js";
app.get("/", (req, res) => res.send("Hello World!"));
// import { login } from "./modules/users/users.services.js";
app.listen(port, () => console.log(`Example app listening on port ${port}!`));

const bootstrap = () => {
  checkConnectionDB();
  app.use(express.json())

  app.use("/users", userRouter);
  app.use("/notes", noteRouter);
  app.get("/", (req, res) => {
    res.send("GET request to the homepage");
  });
  // console.log(randomBytes(32).toString('hex'));
  
  app.listen(3000, () => {
    console.log("Server is running on http://localhost:3000");
  });
};
export default bootstrap;
