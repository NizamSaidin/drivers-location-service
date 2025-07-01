import mongoose from "mongoose";

const DriverLocationHistorySchema = new mongoose.Schema(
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

DriverLocationHistorySchema.index({ driver_id: 1, created_at: -1 });

export const DriverLocationHistoryModel = mongoose.model(
  "driver_location_history",
  DriverLocationHistorySchema
);
