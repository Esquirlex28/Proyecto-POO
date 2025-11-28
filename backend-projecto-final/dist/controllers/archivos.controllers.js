import { Types } from "mongoose";
import Archivo from "../models/archivos.models.js";
export const traerCarpetaPrincipal = async (req, res) => {
    const numero = req.params.numeroUsuario;
    if (!numero || isNaN(parseInt(numero, 10))) {
        return res.status(400).json({ mensaje: "Número de usuario inválido o faltante" });
    }
    const owner = parseInt(numero, 10);
    try {
        const elementos = await Archivo.find({
            propietario: owner,
            carpetaPadre: null
        });
        res.json(elementos);
    }
    catch (error) {
        res.status(500).json({ mensaje: "Error al buscar carpetas principales", error });
    }
};
export const verDentroDeCarpeta = async (req, res) => {
    const numero = req.params.numeroUsuario;
    if (!numero || isNaN(parseInt(numero, 10))) {
        return res.status(400).json({ mensaje: "Número de usuario inválido o faltante" });
    }
    const owner = parseInt(numero, 10);
    let idPadre = null;
    const idParam = req.params.id;
    if (idParam && idParam !== "null") {
        if (!Types.ObjectId.isValid(idParam)) {
            return res.status(400).json({ mensaje: "El id no es válido" });
        }
        idPadre = new Types.ObjectId(idParam);
    }
    const archivo = await Archivo.find({
        propietario: owner,
        carpetaPadre: idPadre
    });
    res.json(archivo);
};
export const hacerArchivoNuevo = async (req, res) => {
    const archivo = new Archivo(req.body);
    await archivo.save();
    res.status(201).json(archivo);
};
export const modificarArchivo = async (req, res) => {
    const archivoModificado = await Archivo.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!archivoModificado) {
        return res.status(404).json({ mensaje: "No existe ese archivo" });
    }
    res.json(archivoModificado);
};
export const borrarArchivo = async (req, res) => {
    const archivoBorrado = await Archivo.findByIdAndDelete(req.params.id);
    if (!archivoBorrado) {
        return res.status(404).json({ mensaje: "No se encontró el archivo" });
    }
    res.json({ mensaje: "Se eliminó correctamente" });
};
export const filtrarPorTipo = async (req, res) => {
    try {
        const { numeroUsuario, tipo } = req.params;
        if (!numeroUsuario || isNaN(parseInt(numeroUsuario, 10))) {
            return res.status(400).json({ mensaje: "Número de usuario inválido o faltante" });
        }
        if (!tipo || typeof tipo !== "string") {
            return res.status(400).json({ mensaje: "Tipo de archivo inválido o faltante" });
        }
        const resultados = await Archivo.find({
            propietario: parseInt(numeroUsuario, 10),
            tipo
        });
        res.json(resultados);
    }
    catch (error) {
        res.status(500).json({ mensaje: "Hubo un error al buscar", error });
    }
};
export const buscarArchivoPorNombre = async (req, res) => {
    const numero = req.params.numeroUsuario;
    if (!numero || isNaN(parseInt(numero, 10))) {
        return res.status(400).json({ mensaje: "Número de usuario inválido o faltante" });
    }
    const dueno = parseInt(numero, 10);
    const { q } = req.query;
    if (!q || typeof q !== "string") {
        return res.status(400).json({ mensaje: "Falta el término de búsqueda" });
    }
    try {
        const resultados = await Archivo.find({
            propietario: dueno,
            nombre: { $regex: q, $options: "i" }
        }).sort({ fechaModificacion: -1 });
        res.json(resultados);
    }
    catch (error) {
        res.status(500).json({ mensaje: "Error al buscar archivos", error });
    }
};
export const obtenerArchivoPorID = async (req, res) => {
    try {
        const resultado = await Archivo.findById(req.params.id);
        if (!resultado) {
            return res.status(404).json({ mensaje: "Archivo no existe" });
        }
        res.json(resultado);
    }
    catch (error) {
        res.status(400).json({ mensaje: "El ID no tiene el formato correcto" });
    }
};
export const compartirArchivos = async (req, res) => {
    const archivo = await Archivo.findById(req.params.id);
    if (!archivo) {
        return res.status(404).json({ mensaje: 'El archivo no existe' });
    }
    const { usuarios } = req.body;
    for (let i = 0; i < usuarios.length; i++) {
        const u = usuarios[i];
        const yaExiste = archivo.compartido.some((c) => c.usuario === u.usuario);
        if (!yaExiste) {
            archivo.compartido.push({
                usuario: u.usuario,
                permisos: u.permisos
            });
        }
    }
    await archivo.save();
    res.json({ mensaje: 'Se compartió el archivo' });
};
//# sourceMappingURL=archivos.controllers.js.map