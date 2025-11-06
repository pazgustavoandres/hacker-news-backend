const axios = require('axios');
const articleModel = require('../models/article');

const HACKER_NEWS_API_URL = process.env.HACKER_NEWS_API_URL || 
  'http://hn.algolia.com/api/v1/search_by_date?query=nodejs';

// Obtener artículos de la API de Hacker News
const fetchArticles = async () => {
  try {
    console.log('📡 Obteniendo artículos de Hacker News...');
    const response = await axios.get(HACKER_NEWS_API_URL);
    
    if (response.data && response.data.hits) {
      console.log(`✅ Se obtuvieron ${response.data.hits.length} artículos`);
      return response.data.hits;
    }
    
    return [];
  } catch (error) {
    console.error('❌ Error al obtener artículos de Hacker News:', error.message);
    throw error;
  }
};

// Guardar artículos en la base de datos
const saveArticlesToDatabase = async () => {
  try {
    const articles = await fetchArticles();
    let savedCount = 0;
    let skippedCount = 0;
    let deletedCount = 0;
    
    for (const article of articles) {
      try {
        // Usar story_id como identificador único, o objectID si no existe
        article.story_id = article.story_id || article.objectID;
        
        const saved = await articleModel.saveArticle(article);
        if (saved && saved.id) {
          // Artículo guardado o actualizado exitosamente
          savedCount++;
        } else if (saved === null) {
          // null significa que fue eliminado previamente y no se debe guardar
          deletedCount++;
        } else {
          // undefined o objeto sin id significa que ya existe (duplicado)
          skippedCount++;
        }
      } catch (error) {
        console.error('❌ Error al guardar un artículo:', error.message);
      }
    }
    
    console.log(`✅ Guardados: ${savedCount}, Omitidos (duplicados): ${skippedCount}, Omitidos (eliminados): ${deletedCount}`);
    return { saved: savedCount, skipped: skippedCount, deleted: deletedCount, total: articles.length };
  } catch (error) {
    console.error('❌ Error al guardar artículos:', error.message);
    throw error;
  }
};

module.exports = {
  fetchArticles,
  saveArticlesToDatabase
};

