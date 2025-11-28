import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import Usuario from "../models/usuario.model.js";
export const registrarUsuario = async (req, res) => {
    const { correo, contraseña, nombre } = req.body;
    if (!correo || !contraseña || !nombre) {
        return res.status(400).json({ mensaje: "Campos requeridos: correo y contraseña" });
    }
    try {
        const existe = await Usuario.findOne({ correo });
        if (existe) {
            return res.status(409).json({ mensaje: "Ese correo ya está en uso" });
        }
        const hash = await bcrypt.hash(contraseña, 12);
        const numeroUsuario = (await Usuario.countDocuments()) + 1;
        const nuevoUsuario = new Usuario({
            nombre,
            correo,
            contraseña: hash,
            numeroUsuario,
            plan: "Básico",
        });
        await nuevoUsuario.save();
        const { contraseña: _, ...usuarioSinClave } = nuevoUsuario.toObject();
        res.status(201).json({
            mensaje: "Usuario creado correctamente",
            usuario: usuarioSinClave,
        });
    }
    catch (err) {
        console.error("Error al registrar:", err);
        res.status(500).json({ mensaje: "Error interno al registrar usuario" });
    }
};
export const loginUsuario = async (req, res) => {
    const { correo, contraseña } = req.body;
    if (!correo || !contraseña) {
        return res.status(400).json({ mensaje: "Debes ingresar correo y contraseña" });
    }
    try {
        const usuario = await Usuario.findOne({ correo });
        if (!usuario) {
            return res.status(401).json({ mensaje: "Credenciales inválidas" });
        }
        const coincide = await bcrypt.compare(contraseña, usuario.contraseña);
        if (!coincide) {
            return res.status(401).json({ mensaje: "Credenciales inválidas" });
        }
        const token = jwt.sign({ id: usuario._id }, process.env.JWT_SECRET || "secreto", {
            expiresIn: "1h",
        });
        const { contraseña: _, ...usuarioSinClave } = usuario.toObject();
        res.json({
            mensaje: "Inicio de sesión exitoso",
            usuario: usuarioSinClave,
            token,
        });
    }
    catch (err) {
        console.error("Error en login:", err);
        res.status(500).json({ mensaje: "Error interno al iniciar sesión" });
    }
};
export const obtenerUsuarioPorId = async (req, res) => {
    const id = Number(req.params.id);
    try {
        const usuario = await Usuario.findOne({ numeroUsuario: id }).lean();
        if (!usuario) {
            return res.status(404).json({ mensaje: "Usuario no encontrado" });
        }
        const { contraseña, ...usuarioSinClave } = usuario;
        res.json(usuarioSinClave);
    }
    catch (err) {
        console.error("Error al obtener usuario:", err);
        res.status(500).json({ mensaje: "Error interno al consultar usuario" });
    }
};
// Actualizar usuario
export const actualizarUsuario = async (req, res) => {
    const id = Number(req.params.id);
    const { correo, usuario, contraseña, img } = req.body;
    try {
        const cambios = {};
        if (correo)
            cambios.correo = correo;
        if (contraseña)
            cambios.contraseña = await bcrypt.hash(contraseña, 12);
        const actualizado = await Usuario.findOneAndUpdate({ numeroUsuario: id }, cambios, { new: true });
        if (!actualizado) {
            return res.status(404).json({ mensaje: "No se pudo actualizar el usuario" });
        }
        const { contraseña: _, ...usuarioSinClave } = actualizado.toObject();
        res.json({
            mensaje: "Usuario actualizado",
            usuario: usuarioSinClave,
        });
    }
    catch (err) {
        console.error("Error al actualizar:", err);
        res.status(500).json({ mensaje: "Error interno al actualizar usuario" });
    }
};
// Cambiar plan
export const cambiarPlan = async (req, res) => {
    const id = Number(req.params.id);
    const { plan } = req.body;
    const planesValidos = ["Básico", "PRO", "Ilimitado"];
    if (!planesValidos.includes(plan)) {
        return res.status(400).json({ mensaje: "Plan inválido" });
    }
    try {
        const actualizado = await Usuario.findOneAndUpdate({ numeroUsuario: id }, { plan }, { new: true });
        if (!actualizado) {
            return res.status(404).json({ mensaje: "Usuario no encontrado" });
        }
        const { contraseña, ...usuarioSinClave } = actualizado.toObject();
        res.json({
            mensaje: `Plan cambiado a ${plan}`,
            usuario: usuarioSinClave,
        });
    }
    catch (err) {
        console.error("Error al cambiar plan:", err);
        res.status(500).json({ mensaje: "Error interno al cambiar plan" });
    }
};
//# sourceMappingURL=usuarios.controllers.js.map