import type { Request, Response, NextFunction } from "express";
import { Types } from "mongoose";
export interface AuthRequest extends Request {
    usuarioId?: Types.ObjectId;
}
export declare const protegerRuta: (req: AuthRequest, res: Response, next: NextFunction) => Promise<Response<any, Record<string, any>> | undefined>;
//# sourceMappingURL=autentificacion.middleware.d.ts.map