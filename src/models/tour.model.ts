
import mongoose, { Schema, Document } from "mongoose";

export interface ITour extends Document {
  slug: string;
  name: string;
  region: string;
  category: string;
  description: string;
  longDescription: string;
  price: number;
  duration: string;
  rating: number;
  image: string;
  gallery: string[];
  highlights: string[];
}

const tourSchema = new Schema<ITour>(
  {
    slug: {
      type: String,
      required: true,
      unique: true,
      trim: true,
      lowercase: true,
    },

    name: {
      type: String,
      required: true,
      trim: true,
    },

    region: {
      type: String,
      required: true,
    },

    category: {
      type: String,
      required: true,
    },

    description: {
      type: String,
      required: true,
    },

    longDescription: {
      type: String,
      required: true,
    },

    price: {
      type: Number,
      required: true,
      min: 0,
    },

    duration: {
      type: String,
      required: true,
    },

    rating: {
      type: Number,
      default: 0,
      min: 0,
      max: 5,
    },

    image: {
      type: String,
      required: true,
    },

    gallery: {
      type: [String],
      default: [],
    },

    highlights: {
      type: [String],
      default: [],
    },
  },
  {
    timestamps: true,
  }
);

const Tour = mongoose.model<ITour>("Tour", tourSchema);

export default Tour;
