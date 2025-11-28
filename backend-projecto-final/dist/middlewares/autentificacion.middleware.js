import jwt from "jsonwebtoken";
import Usuario from "../models/usuario.model.js";
import { Types } from "mongoose";
const JWT_SECRET = process.env.JWT_SECRET || "secreto";
export const protegerRuta = async (req, res, next) => {
    let token = req.headers.authorization?.split(" ")[1];
    if (!token) {
        return res.status(401).json({ mensaje: "Token de autorización faltante" });
    }
    else {
        try {
            const decoded = jwt.verify(token, JWT_SECRET);
            req.usuarioId = new Types.ObjectId(decoded.id);
            next();
        }
        catch (err) {
            console.error("Error en autenticación:", err);
            return res.status(401).json({ mensaje: "Token inválido" });
        }
    }
};
//# sourceMappingURL=autentificacion.middleware.js.map