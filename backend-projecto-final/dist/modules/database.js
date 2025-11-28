import mongoose from "mongoose";
const bd = "Proyecto";
const port = "27017";
const host = "localhost";
class DataBase {
    constructor() {
        this.conectar();
    }
    conectar() {
        mongoose
            .connect(`mongodb://${host}:${port}/${bd}`)
            .then(() => console.log("Conexión a la base de datos exitosa"))
            .catch((error) => console.log("Error en la conexión a la base de datos", error));
    }
}
export default new DataBase();
//# sourceMappingURL=database.js.map