import { Request, Response } from "express";
import { streamUpload } from "../middleware/upload_image.js";
import Tour from "../models/tour.model.js";


// CREATE TOUR
export const createTour = async (req: Request, res: Response) => {
  try {
    const {
      slug,
      name,
      region,
      category,
      description,
      longDescription,
      price,
      duration,
      rating,
      highlights,
    } = req.body;

    console.log("req.body:", req.body);
    // Get uploaded files
    const files = req.files as Express.Multer.File[];

    // Validate images
    if (!files || files.length === 0) {
      res.status(400).json({
        success: false,
        message: "At least one tour image is required",
      });
      return;
    }

    // Convert highlights string into array
    const highlightsArray: string[] = highlights
      ? highlights.split(",").map((item: string) => item.trim())
      : [];

    // Upload all images to Cloudinary
    const uploadResults = await Promise.all(
      files.map((file) => streamUpload(file, "tourimages"))
    ) as { secure_url: string }[];

    // First image = main image
    const image = uploadResults[0].secure_url;

    // Remaining images = gallery
    const gallery = uploadResults
      .slice(1)
      .map((result) => result.secure_url);

    // Create tour
    const tour = await Tour.create({
      slug,
      name,
      region,
      category,
      description,
      longDescription,
      price: Number(price),
      duration,
      rating: rating ? Number(rating) : 0,
      image,
      gallery,
      highlights: highlightsArray,
    });

    res.status(201).json({
      success: true,
      message: "Tour created successfully",
      data: tour,
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to create tour",
      error: error instanceof Error ? error.message : error,
    });
  }
};

// GET ALL TOURS
export const getAllTours = async (req: Request, res: Response) => {
  try {
    const tours = await Tour.find();

    res.status(200).json({
      success: true,
      data: tours,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to fetch tours",
    });
  }
};


// get by id 
export const getTourById = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const tour = await Tour.findById(id);

    if (!tour) {
      return res.status(404).json({
        success: false,
        message: "Tour not found",
      });
    }

    res.status(200).json({
      success: true,
      data: tour,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to fetch tour",
    });
  }
};