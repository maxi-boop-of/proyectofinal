import { Pool } from 'pg';

export const pool = new Pool({
  host: 'localhost',
  port: 5434, // si usas 5432 cámbialo aquí
  user: 'postgres',
  password: '04911490',
  database: 'libreriagael_db'
});

pool.on('connect', () => {
  console.log('✅ Conectado a PostgreSQL correctamente');
});

pool.on('error', (err) => {
  console.error('❌ Error en PostgreSQL:', err);
});