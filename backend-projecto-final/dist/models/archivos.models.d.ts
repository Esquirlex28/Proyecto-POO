import mongoose, { Document, Types } from 'mongoose';
interface PermisoCompartido {
    usuario: Number;
    permisos: 'lectura' | 'escritura';
}
export interface Archivo extends Document {
    nombre: string;
    propietario: Number;
    carpetaPadre?: Types.ObjectId;
    fechaCreacion: Date;
    fechaModificacion: Date;
    tipo: 'carpeta' | 'proyecto' | 'snippet';
    codigoHTML?: string;
    codigoCSS?: string;
    codigoJS?: string;
    lenguaje?: string;
    codigo?: string;
    compartido: PermisoCompartido[];
}
declare const ModeloArchivo: mongoose.Model<Archivo, {}, {}, {}, mongoose.Document<unknown, {}, Archivo, {}, mongoose.DefaultSchemaOptions> & Archivo & Required<{
    _id: Types.ObjectId;
}> & {
    __v: number;
}, any, Archivo>;
export default ModeloArchivo;
//# sourceMappingURL=archivos.models.d.ts.map