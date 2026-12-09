import { Request, Response } from "express";
import Tour from "../models/tour.model.js";

// CREATE TOUR
export const createTour = async (req: Request, res: Response) => {
  try {
    const tour = await Tour.create(req.body);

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
    const tours = await Tour.find().sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      total: tours.length,
      data: tours,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to fetch tours",
    });
  }
};

// GET SINGLE TOUR BY SLUG
export const getTourBySlug = async (req: Request, res: Response) => {
  try {
    const { slug } = req.params;

    const tour = await Tour.findOne({ slug });

    if (!tour) {
      res.status(404).json({
        success: false,
        message: "Tour not found",
      });
      return;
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

// UPDATE TOUR
export const updateTour = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;

    const tour = await Tour.findByIdAndUpdate(id, req.body, {
      new: true,
      runValidators: true,
    });

    if (!tour) {
      res.status(404).json({
        success: false,
        message: "Tour not found",
      });
      return;
    }

    res.status(200).json({
      success: true,
      message: "Tour updated successfully",
      data: tour,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to update tour",
      error: error instanceof Error ? error.message : error,
    });
  }
};

// DELETE TOUR
export const deleteTour = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;

    const tour = await Tour.findByIdAndDelete(id);

    if (!tour) {
      res.status(404).json({
        success: false,
        message: "Tour not found",
      });
      return;
    }

    res.status(200).json({
      success: true,
      message: "Tour deleted successfully",
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to delete tour",
    });
  }
};
