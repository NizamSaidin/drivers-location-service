import { Request, Response } from "express";
import {
  findAllLocationByDriver,
  findLatestLocationByDriver,
  saveDriverLocation,
  saveDriverLocationHistory,
} from "../../services/driver-locations";
import {
  GetDriverLocationHistorySchema,
  GetLatestDriverLocationSchema,
  StoreDriverLocationSchema,
} from "./validators";

export const getDriverLocationHistory = async (req: Request, res: Response) => {
  const parsed = GetDriverLocationHistorySchema.safeParse(req.params);
  if (!parsed.success) {
    res.status(400).json({ errors: parsed.error.format() });
    return;
  }

  const { driver_id } = parsed.data;

  try {
    const history = await findAllLocationByDriver(driver_id);
    if (!history || history.length === 0) {
      res.status(404).json({ error: "No location history for driver" });
      return;
    }

    res.status(200).json(history);
  } catch (err: any) {
    console.error(err);
    res.status(500).json({ error: "Failed to fetch location history" });
  }
  return;
};

export const storeDriverLocation = async (req: Request, res: Response) => {
  const parsed = StoreDriverLocationSchema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ errors: parsed.error.format() });
    return;
  }

  const { driver_id, latitude, longitude } = parsed.data;
  const timestamp = new Date();

  try {
    const latest = await saveDriverLocation(
      driver_id,
      latitude,
      longitude,
      timestamp
    );

    await saveDriverLocationHistory(driver_id, latitude, longitude, timestamp);

    res.status(200).json(latest);
  } catch (err: any) {
    console.error(err);
    res.status(500).json({ error: "Failed to store location" });
  }

  return;
};

export const getLatestDriverLocation = async (req: Request, res: Response) => {
  const parsed = GetLatestDriverLocationSchema.safeParse(req.params);
  if (!parsed.success) {
    res.status(400).json({ errors: parsed.error.format() });
    return;
  }

  const { driver_id } = parsed.data;

  try {
    const latest = await findLatestLocationByDriver(driver_id);
    if (!latest) {
      res.status(404).json({ error: "No location found for driver" });
      return;
    }
    res.status(200).json(latest);
  } catch (err: any) {
    console.error(err);
    res.status(500).json({ error: "Failed to fetch latest location" });
  }
  return;
};
