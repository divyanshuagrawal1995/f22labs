import express from "express";
import sequelize from "./config/database.ts";
import requestLogger from "./middlewares/requestLogger.ts";

const app = express();

app.use(express.json());
app.use(requestLogger)

sequelize
  .authenticate()
  .then(() => {
    console.log("Database connected...");
    return sequelize.sync({alter:true}); // Sync models
  })
  .catch((err) => console.error("Error connecting DB:", err));

export default app;
