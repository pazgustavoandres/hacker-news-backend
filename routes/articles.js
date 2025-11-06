const express = require('express');
const router = express.Router();
const articleModel = require('../models/article');

// GET /api/articles - Obtener todos los artículos con paginación
router.get('/', async (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;
    
    const articles = await articleModel.getAllArticles(page, limit);
    const total = await articleModel.countArticles();
    
    res.json({
      success: true,
      data: articles,
      pagination: {
        page,
        limit,
        total,
        totalPages: Math.ceil(total / limit)
      }
    });
  } catch (error) {
    console.error('❌ Error al obtener artículos:', error);
    res.status(500).json({
      success: false,
      message: 'Error al obtener artículos',
      error: error.message
    });
  }
});

// GET /api/articles/:id - Obtener un artículo por ID
router.get('/:id', async (req, res) => {
  try {
    const article = await articleModel.getArticleById(req.params.id);
    
    if (!article) {
      return res.status(404).json({
        success: false,
        message: 'Artículo no encontrado'
      });
    }
    
    res.json({
      success: true,
      data: article
    });
  } catch (error) {
    console.error('❌ Error al obtener artículo:', error);
    res.status(500).json({
      success: false,
      message: 'Error al obtener artículo',
      error: error.message
    });
  }
});

// DELETE /api/articles/:id - Eliminar un artículo
router.delete('/:id', async (req, res) => {
  try {
    const deletedArticle = await articleModel.deleteArticle(req.params.id);
    
    if (!deletedArticle) {
      return res.status(404).json({
        success: false,
        message: 'Artículo no encontrado o ya eliminado'
      });
    }
    
    res.json({
      success: true,
      message: 'Artículo eliminado correctamente',
      data: deletedArticle
    });
  } catch (error) {
    console.error('❌ Error al eliminar artículo:', error);
    res.status(500).json({
      success: false,
      message: 'Error al eliminar artículo',
      error: error.message
    });
  }
});

module.exports = router;

