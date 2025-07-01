import { z } from "zod";


export const GetDriverLocationHistorySchema = z.object({
  driver_id: z.string().min(1, "driver_id is required"),
});


export const StoreDriverLocationSchema = z.object({
  driver_id: z.string().min(1, "driver_id is required"),
  latitude: z.number({ required_error: "latitude is required" }),
  longitude: z.number({ required_error: "longitude is required" }),
});

export const GetLatestDriverLocationSchema = z.object({
  driver_id: z.string().min(1, "driver_id is required"),
});
