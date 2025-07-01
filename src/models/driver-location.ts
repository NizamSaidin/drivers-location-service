import mongoose from "mongoose";

const DriverLocationSchema = new mongoose.Schema(
  {
    driver_id: { type: String, required: true, index: true },
    latitude: { type: Number, required: true },
    longitude: { type: Number, required: true },
  },
  {
    timestamps: {
      createdAt: "created_at",
      updatedAt: "updated_at",
    },
  }
);

DriverLocationSchema.index({ driver_id: 1, updated_at: -1 });

export const DriverLocationModel = mongoose.model(
  "driver_location",
  DriverLocationSchema
);
