import mongoose, { Document } from "mongoose";
export interface Usuario extends Document {
    nombre: string;
    correo: string;
    contraseña: string;
    plan: "Básico" | "PRO" | "Ilimitado";
    numeroUsuario: number;
}
declare const _default: mongoose.Model<Usuario, {}, {}, {}, mongoose.Document<unknown, {}, Usuario, {}, mongoose.DefaultSchemaOptions> & Usuario & Required<{
    _id: mongoose.Types.ObjectId;
}> & {
    __v: number;
}, any, Usuario>;
export default _default;
//# sourceMappingURL=usuario.model.d.ts.map