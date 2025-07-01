import { DriverLocationModel } from "models/driver-location";
import { DriverLocationHistoryModel } from "models/driver-location-history";

// Get all location records (optional usage for debugging or admin)
export const findAllLocationByDriver = (driverId: string) => {
  return DriverLocationHistoryModel.find({ driver_id: driverId }).sort({
    timestamp: -1,
  });
};

export const saveDriverLocation = (
  driverId: string,
  latitude: number,
  longitude: number,
  timestamp: Date
) => {
  return DriverLocationModel.findOneAndUpdate(
    { driver_id: driverId },
    { driver_id: driverId, latitude, longitude, timestamp },
    { upsert: true, new: true }
  ).exec();
};

export const saveDriverLocationHistory = (
  driverId: string,
  latitude: number,
  longitude: number,
  timestamp: Date
) => {
  return DriverLocationHistoryModel.create({
    driver_id: driverId,
    latitude,
    longitude,
    timestamp,
  });
};

// Get the latest location for a specific driver
export const findLatestLocationByDriver = async (driverId: string) => {
  return await DriverLocationModel.findOne({ driver_id: driverId }).sort({
    timestamp: -1,
  });
};
