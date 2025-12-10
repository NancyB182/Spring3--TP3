//Aquí nos conectamos a MongoDB local usando Mongoose//

import mongoose from 'mongoose';

const MONGO_URI = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/superheroes';

export async function connectDB() {
    try {
        await mongoose.connect(MONGO_URI);
        console.log('Conexión exitosa a MongoDB local');
    } catch (error) {
        console.error('Error de conexión a MongoDB', error);
        process.exit(1);
    }
}
