import mongoose from "mongoose";

const bd: string = "Proyecto";
const port: string = "27017";
const host: string = "localhost";

class DataBase {
    constructor() {
        this.conectar();
    }

    public conectar(): void {
        mongoose
            .connect(`mongodb://${host}:${port}/${bd}`)
            .then(() => console.log("Conexión a la base de datos exitosa"))
            .catch((error) =>
                console.log("Error en la conexión a la base de datos", error)
            );
    }
}

export default new DataBase();