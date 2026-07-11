import express from "express";
import { createSale, deleteSale, getSale, getSaleByDate, getSaleById, getSaleByParams, updateSale } from "../controllers/saleController.js";

const routes = express.Router();

routes.post("/sales", createSale);
routes.get("/sales", getSale);
routes.get("/sales/:id", getSaleById);
routes.put("/sales/:id", updateSale);
routes.delete("/sales/:id", deleteSale);

routes.get("/", (req, res) => {
  const healthCheck = {
    uptime: process.uptime(),
    message: "Ok",
    timestamp: Date.now(),
  };
  
  res.send(healthCheck);
});

export default routes;