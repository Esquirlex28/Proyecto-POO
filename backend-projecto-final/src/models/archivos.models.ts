import mongoose, { Document, Schema, Types } from 'mongoose';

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

const SchemaArchivo = new Schema({
  tipo: {
    type: String,
    enum: ['carpeta', 'proyecto', 'snippet'],
    required: true
  },
  nombre: {
    type: String,
    required: true,
    trim: true,
    maxlength: 40
  },
  propietario: {
    type: Number,
    required: true,
    ref: 'Usuario'
  },
  carpetaPadre: {
    type: Schema.Types.ObjectId,
    default: null,
    ref: 'Archivo'
  },
  compartido: [{
    usuario: {
      type: Number,
      required: true,
      ref: 'Usuario'
    },
    permisos: {
      type: String,
      default: 'lectura',
      enum: ['lectura', 'escritura']
    }
  }],
  codigoHTML: { type: String, default: '' },
  codigoCSS: { type: String, default: '' },
  codigoJS: { type: String, default: '' },
  codigo: String,
  lenguaje: {
    type: String,
    enum: ['html', 'css', 'javascript', 'typescript', 'python', 'java', 'php', 'sql', 'otros']
  },
  fechaCreacion: { type: Date, default: Date.now },
  fechaModificacion: { type: Date, default: Date.now }
}, {
  versionKey: false,
  timestamps: true
});

// Índices
SchemaArchivo.index({ nombre: 1, propietario: 1, carpetaPadre: 1 }, { unique: true });
SchemaArchivo.index({ propietario: 1, tipo: 1 });
SchemaArchivo.index({ propietario: 1, carpetaPadre: 1 });
SchemaArchivo.index({ 'compartido.usuario': 1 });

// Hook sin next()
SchemaArchivo.pre("save", function () {
  if (!this.isNew) {
    this.fechaModificacion = new Date();
  }
});

// Hook sin next()
SchemaArchivo.pre("validate", function () {
  if (this.tipo === "proyecto") {
    if (!this.codigoHTML) this.codigoHTML = "";
    if (!this.codigoCSS) this.codigoCSS = "";
    if (!this.codigoJS) this.codigoJS = "";
  }

  if (this.tipo === "snippet" && !this.codigo) {
    throw new Error("El código es requerido para snippets");
  }

  if (this.tipo === "snippet" && !this.lenguaje) {
    throw new Error("El lenguaje es requerido para snippets");
  }
});

// Métodos
SchemaArchivo.methods.puedeAcceder = function (idUsuario: string, accion: string = 'lectura'): boolean {
  const esPropietario = this.propietario.toString() === idUsuario.toString();
  if (esPropietario) return true;

  const permisoEncontrado = this.compartido.find((item: PermisoCompartido) =>
    item.usuario.toString() === idUsuario.toString()
  );

  if (!permisoEncontrado) return false;

  if (accion === 'escritura') {
    return permisoEncontrado.permisos === 'escritura';
  }

  return true;
};

// Estáticos
SchemaArchivo.statics.totalProyectos = function (idUsuario: string): Promise<number> {
  return this.countDocuments({ propietario: idUsuario, tipo: 'proyecto' });
};

const ModeloArchivo = mongoose.model<Archivo>('archivos', SchemaArchivo, 'archivos');

export default ModeloArchivo;


