import 'dotenv/config'; // 🔥 ¡LÍNEA 1 OBLIGATORIA! Carga las variables antes que todo
import express from 'express';
import cors from 'cors';

import './config/database'; // Importa la base de datos ya con las variables leídas

import productosRoutes from './routes/productos.routes';
import authRoutes from './routes/auth.routes';
import ventasRoutes from './routes/ventas.routes';
import clientesRoutes from './routes/clientes.routes';
import proveedoresRoutes from './routes/proveedores.routes';
import comprasRoutes from './routes/compras.routes';
import dashboardRoutes from './routes/dashboard.routes';

const app = express();

app.use(cors());
app.use(express.json());

// Registro de Rutas / Endpoints
app.use('/api/auth', authRoutes);
app.use('/api/ventas', ventasRoutes);
app.use('/api/compras', comprasRoutes);
app.use('/api/clientes', clientesRoutes);
app.use('/api/proveedores', proveedoresRoutes);
app.use('/api/dashboard', dashboardRoutes);
app.use('/api/productos', productosRoutes);

app.get('/', (req, res) => {
  res.json({
    mensaje: 'API LibreriaGael funcionando'
  });
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`🚀 Servidor ejecutándose en puerto ${PORT}`);
});