import mongoose from "mongoose";
import configServices from "../config/config.services.js";
import { UserModel } from "../models/user.model.js";
const dbName = configServices.db.name;
const URI = configServices.db.uri;
export const checkConnectionDB = async () => {
  try {
    await mongoose.connect(URI, { serverSelectionTimeoutMS: 5000 });

    console.log(`Database ${dbName} connected`);
    await UserModel.syncIndexes();
    //3shan law shelt elindex mn elschema tsheeloh mn eldatabase
    // try {
    //   await UserModel.collection.dropIndex("email_1");
    //   console.log("hi");
    // } catch (error) {
    //   console.log("index dropping failed", error);
    // }

  } catch (error) {
    console.log("Failed to connect to the Database", error);
  }
};
