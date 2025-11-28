import express from "express";
import usuariosRoutes from "./routes/usuarios.routes.js";
import archivosRoutes from "./routes/archivos.routes.js"; 
import database from "./modules/database.js";
import cors from "cors";

const app: express.Application = express();
const PORT = 3000;


app.use(cors());
database.conectar();
app.use(express.json());

app.use("/api/usuarios", usuariosRoutes);
app.use("/api/archivos", archivosRoutes);

app.get("/", (req: express.Request, res: express.Response) => {
    res.send("Servidor Backend funcionando correctamente");
});

app.listen(PORT, () => {
    console.log(`Servidor corriendo en puerto ${PORT}`);
});
