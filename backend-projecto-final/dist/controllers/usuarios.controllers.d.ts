import type { Request, Response } from "express";
export declare const registrarUsuario: (req: Request, res: Response) => Promise<Response<any, Record<string, any>> | undefined>;
export declare const loginUsuario: (req: Request, res: Response) => Promise<Response<any, Record<string, any>> | undefined>;
export declare const obtenerUsuarioPorId: (req: Request, res: Response) => Promise<Response<any, Record<string, any>> | undefined>;
export declare const actualizarUsuario: (req: Request, res: Response) => Promise<Response<any, Record<string, any>> | undefined>;
export declare const cambiarPlan: (req: Request, res: Response) => Promise<Response<any, Record<string, any>> | undefined>;
//# sourceMappingURL=usuarios.controllers.d.ts.map