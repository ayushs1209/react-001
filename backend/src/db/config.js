import mongoose from "mongoose";

export function connectDB(mongo_URI) {
  mongoose.connect(`${mongo_URI}newDB`)
  .then((database) => (console.log("Successful",database.connection.host)))
  .catch(() => (console.log("Unsuccessful")))
}
