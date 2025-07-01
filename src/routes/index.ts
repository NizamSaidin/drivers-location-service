import express from "express";
import {
  getDriverLocationHistory,
  getLatestDriverLocation,
  storeDriverLocation,
} from "../controllers/driver-locations";

const router = express.Router();

export default (): express.Router => {
  router.post("/location", storeDriverLocation);
  router.get("/location/:driver_id", getLatestDriverLocation);
  router.get("/location/:driver_id/history", getDriverLocationHistory);
  return router;
};
