
// controllers/goodricke.controller.js
import Goodricke from "../models/goodricke.model.js";

// Controller to create a new stock entry
export const createStockEntry = async (req, res) => {
  try {
    const { location, date, stock } = req.body;

    // Validate payload
    if (!location || !date || !stock || !Array.isArray(stock)) {
      return res.status(400).json({success:false, message: "Invalid payload" });
    }

    const existingEntry = await Goodricke.findOne({ location, date });
    if (existingEntry) {
      return res.status(409).json({success : false , message: "Entry already exists" });
    }

    // Convert opening and closing to numbers
    const processedStock = stock.map((item) => ({
      product: item.product,
      opening: Number(item.opening),
      closing: Number(item.closing),
    }));

    // Create and save new entry
    const newEntry = new Goodricke({
      location,
      date,
      stock: processedStock,
    });

    const savedEntry = await newEntry.save();

    res.status(201).json({
      success : true,
      data: savedEntry,
    });
  } catch (error) {
    console.error("Error saving stock entry:", error);
    res.status(500).json({success : false , message: "Server error" });
  }
};

export const getStockEntriesByDate = async (req, res) => {
  try {
    const { date } = req.query;

    if (!date) {
      return res.status(400).json({success : false , message: "Date query parameter is required" });
    }

    // Find entries matching the given date
    const entries = await Goodricke.find({ date }).sort({ createdAt: -1 });

    res.status(200).json({
      success : true,
      data: entries,
    });
  } catch (error) {
    console.error("Error fetching stock entries by date:", error);
    res.status(500).json({success : false , message: "Server error" });
  }
};
