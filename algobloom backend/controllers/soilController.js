import { analyzeSoilImage } from "../services/soilService.js";

export const analyzeSoil = async (req, res) => {
  try {
    // Image handling dummy for now
    const soilData = await analyzeSoilImage();
    res.json(soilData);
  } catch (error) {
    res.status(500).json({ error: "Soil analysis failed", details: error.message });
  }
};
