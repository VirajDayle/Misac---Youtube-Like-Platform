import { Schema } from "mongoose";

export const fileSchema = new Schema(
  {
    url: {
      type: String,
      required: true,
    },
    public_id: {
      type: String,
      required: true,
    },
    resource_type: {
      type: String,
      enum: ["image", "video", "raw"],
      required: true,
    },
  },
  { _id: false }
);
