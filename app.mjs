//Aquí configuramos el servidor Express, las rutas y la conexión a la base de datos//

import express from 'express';
import methodOverride from 'method-override';
import path from 'path';
import { fileURLToPath } from 'url';

import { connectDB } from './config/dbConfig.mjs';
import apiRoutes from './routes/apiRoutes.mjs';
import uiRoutes from './routes/uiRoutes.mjs';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(methodOverride('_method'));

app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));
app.use(express.static(path.join(__dirname, 'public')));

await connectDB();

// API //
app.use('/api/superheroes', apiRoutes);

// UI //
app.use('/ui', uiRoutes);

// 404 //
app.use((req, res) => {
  if (req.headers.accept?.includes('application/json')) {
    return res.status(404).json({ mensaje: 'Ruta no encontrada' });
  }
  res.status(404).render('404', { url: req.originalUrl });
});

app.listen(PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`);
});
