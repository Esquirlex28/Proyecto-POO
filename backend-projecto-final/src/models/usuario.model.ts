import mongoose, { Document, Schema } from "mongoose";


export interface Usuario extends Document {
    nombre: string;
    correo: string;
    contraseña: string;
    plan: "Básico" | "PRO" | "Ilimitado";
    numeroUsuario: number;
}

const usuarioSchema = new Schema<Usuario>({
    nombre: {
        type: String,
        required: true,
        trim: true,
    },
    numeroUsuario: {
        type: Number,
        required: true,
        unique: true,
    },
    correo: {
        type: String,
        required: true,
        unique: true,
        lowercase: true,
        trim: true,
        match: [
        /^\w+([.-]?\w+)*@\w+([.-]?\w+)*(\.\w{2,3})+$/, 
        "Formato de correo inválido",
    ],
    },

    contraseña: {
        type: String,
        required: true,
        minlength: 8,
    },
    plan: {
        type: String,
        enum: ["Básico", "PRO", "Ilimitado"],
        default: "Básico",
    },
});


usuarioSchema.methods.limiteProyectos = function (): number {
    const limites: Record<string, number> = {
        Básico: 5,
        PRO: 20,
        Ilimitado: 70,
    };
        return limites[this.plan] || 0;
};

usuarioSchema.methods.puedeCrearProyecto = async function (): Promise<boolean> {
    const Archivo = mongoose.model("archivos");
    const proyectosActuales = await Archivo.countDocuments({
    propietario: this._id,
    tipo: "proyecto",
    });

    return proyectosActuales < this.limiteProyectos();
};

export default mongoose.model<Usuario>("usuarios", usuarioSchema);

