import bodyParser from "body-parser";
import compression from "compression";
import express from "express";
import http from "http";
import mongoose from "mongoose";
import routes from "./routes";

const app = express();

//Middleware
app.use(compression());
app.use(bodyParser.json());

const MONGO_URL =
  process.env.DB_HOST || "mongodb://localhost:27017/drivers-location-service";
mongoose
  .connect(MONGO_URL)
  .then(() => console.log(`Database connected at ${MONGO_URL}`))
  .catch((err) => console.error("Database connection error", err));

app.use("/", routes());

const server = http.createServer(app);
const port = process.env.PORT || 3030;
server.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});
