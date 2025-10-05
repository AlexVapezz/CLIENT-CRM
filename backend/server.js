import express from "express";
import cors from "cors";

import customersRoutes from "./routes/customers.js";
import accountsRoutes from "./routes/accounts.js";
import servicesRoutes from "./routes/services.js";

const app = express();

app.use(cors());
app.use(express.json());

// Rutas
app.use("/customers", customersRoutes);
app.use("/accounts", accountsRoutes);
app.use("/services", servicesRoutes);

// Iniciar servidor
const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
