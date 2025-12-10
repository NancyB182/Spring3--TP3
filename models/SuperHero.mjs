//Aquí definimos el esquema y validaciones de Mongoose para los superhéroes//

import mongoose from 'mongoose';

const superheroSchema = new mongoose.Schema({
    nombreSuperHeroe: { 
        type: String, 
        required: [true, 'El nombre del superhéroe es obligatorio'],
        trim: true,
        minlength: [3, 'El nombre del superhéroe debe tener al menos 3 caracteres'],
        maxlength: [60, 'El nombre del superhéroe no debe superar los 60 caracteres'],
        validate: {
            validator: function(v) {
                return v && v.trim().length > 0;
            },
            message: 'El nombre del superhéroe no puede estar vacío ni contener solo espacios'
        }
    },
    nombreReal: { 
        type: String, 
        required: [true, 'El nombre real es obligatorio'],
        trim: true,
        minlength: [3, 'El nombre real debe tener al menos 3 caracteres'],
        maxlength: [60, 'El nombre real no debe superar los 60 caracteres'],
        validate: {
            validator: function(v) {
                return v && v.trim().length > 0;
            },
            message: 'El nombre real no puede estar vacío ni contener solo espacios'
        }
    },
    edad: { 
        type: Number, 
        required: [true, 'La edad es obligatoria'],
        min: [0, 'La edad no puede ser negativa'],
        validate: {
            validator: function(v) {
                return typeof v === 'number' && !isNaN(v);
            },
            message: 'La edad debe ser un número válido'
        }
    },
    planetaOrigen: { type: String, default: 'Desconocido' },
    debilidad: String,
    poderes: { 
        type: [String], 
        required: [true, 'Debe especificar al menos un poder'],
        validate: {
            validator: function(arr) {
                if (!Array.isArray(arr) || arr.length === 0) return false;
                return arr.every(p =>
                    typeof p === 'string' &&
                    p.trim().length >= 3 &&
                    p.trim().length <= 60
                );
            },
            message: 'Cada poder debe tener entre 3 y 60 caracteres y no puede estar vacío'
        }
    },
    aliados: [String],
    enemigos: [String],
    createdAt: { type: Date, default: Date.now },
    creador: String,
}, { collection: 'grupo-02' });

const SuperHero = mongoose.model('SuperHero', superheroSchema);
export default SuperHero;
