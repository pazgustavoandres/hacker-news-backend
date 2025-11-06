const express = require('express');
const cors = require('cors');
require('dotenv').config();

const articleModel = require('./models/article');
const cronService = require('./services/cronService');
const articlesRoutes = require('./routes/articles');

const app = express();
const PORT = process.env.PORT || 3001;

// Middlewares
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Rutas
app.use('/api/articles', articlesRoutes);

// Ruta de prueba
app.get('/', (req, res) => {
  res.json({
    message: 'Hacker News API Backend',
    status: 'running',
    endpoints: {
      getAllArticles: 'GET /api/articles',
      getArticleById: 'GET /api/articles/:id',
      deleteArticle: 'DELETE /api/articles/:id'
    }
  });
});

// Inicializar servidor
const startServer = async () => {
  try {
    // Crear tabla si no existe
    await articleModel.createTable();
    
    // Iniciar tarea programada (cada hora)
    cronService.startCronJob();
    
    // Iniciar servidor
    app.listen(PORT, () => {
      console.log(`🚀 Servidor corriendo en http://localhost:${PORT}`);
      console.log(`📊 Endpoints disponibles:`);
      console.log(`   - GET http://localhost:${PORT}/api/articles`);
      console.log(`   - GET http://localhost:${PORT}/api/articles/:id`);
      console.log(`   - DELETE http://localhost:${PORT}/api/articles/:id`);
    });
  } catch (error) {
    console.error('❌ Error al iniciar el servidor:', error);
    process.exit(1);
  }
};

startServer();

