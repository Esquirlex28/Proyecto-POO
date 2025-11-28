import type { Request, Response, NextFunction  } from "express";
import jwt from "jsonwebtoken";
import Usuario from "../models/usuario.model.js";
import { Types } from "mongoose";

export interface AuthRequest extends Request {
    usuarioId?: Types.ObjectId;
}

const JWT_SECRET = process.env.JWT_SECRET || "secreto";

export const protegerRuta = async (req: AuthRequest, res: Response, next: NextFunction) => {
    let token = req.headers.authorization?.split
    (" ")[1];
    if (!token) {
        return res.status(401).json({ mensaje: "Token de autorización faltante" });
    }else{
    try {
        const decoded = jwt.verify(token, JWT_SECRET) as { id: string };
        req.usuarioId = new Types.ObjectId(decoded.id);
        next();
    } catch (err) {
        console.error("Error en autenticación:", err);
        return res.status(401).json({ mensaje: "Token inválido" });
    }
    }
};