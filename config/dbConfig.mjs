import mongoose from 'mongoose';

export async function connectDB(){
    try {
        await mongoose.connect('mongodb+srv://grupo-01:grupo01@cursadanodejs.ls9ii.mongodb.net/Node-js');
        console.log('Conexion exitosa a MongoDB');
    } catch(error) {
        console.error('Error al conectar a MongoDB: ', error);
        process.exit(1);
    }
}

    /*Este archivo configura la conexion centralizada a MongoDB, 
    permitiendo que la aplicacion tenga una unica instancia de conexion
    que puede ser utilizada en cualquier parte del proyecto. */