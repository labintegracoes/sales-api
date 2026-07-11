import express from "express";
import Sale from "../src/models/Sale.js";
import Sequelize from "sequelize";
import config from "../src/config/database.js"
import saleRoutes from "./routes/SaleRoutes.js";

const app = express();
app.use(express.json());

const sequelize = new Sequelize(config);
Sale.init(sequelize);

sequelize.authenticate().then(() => {
  console.log("Conexão com o banco de dados feita com sucesso!");
}).catch( err => {
  console.error(err);
});

app.use("/api/v1/", saleRoutes);

export default app;