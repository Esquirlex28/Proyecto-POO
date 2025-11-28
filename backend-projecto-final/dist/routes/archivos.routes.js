import { Router } from "express";
import { traerCarpetaPrincipal, verDentroDeCarpeta, hacerArchivoNuevo, modificarArchivo, borrarArchivo, filtrarPorTipo, buscarArchivoPorNombre, obtenerArchivoPorID, compartirArchivos } from "../controllers/archivos.controllers.js";
const router = Router();
router.get("/principal/:numeroUsuario", traerCarpetaPrincipal);
router.get("/contenido/:numeroUsuario/:id", verDentroDeCarpeta);
router.post("/", hacerArchivoNuevo);
router.put("/:id", modificarArchivo);
router.delete("/:id", borrarArchivo);
router.get("/tipo/:numeroUsuario/:tipo", filtrarPorTipo);
router.get("/buscar/:numeroUsuario", buscarArchivoPorNombre);
router.get("/id/:id", obtenerArchivoPorID);
router.patch("/compartir/:id", compartirArchivos);
export default router;
//# sourceMappingURL=archivos.routes.js.map