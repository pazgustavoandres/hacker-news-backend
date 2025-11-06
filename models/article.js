const pool = require('../config/database');

// Crear la tabla si no existe
const createTable = async () => {
  // Crear tabla de artículos
  const articlesQuery = `
    CREATE TABLE IF NOT EXISTS articles (
      id SERIAL PRIMARY KEY,
      story_id INTEGER,
      title TEXT NOT NULL,
      url TEXT,
      author VARCHAR(255),
      created_at TIMESTAMP,
      story_title TEXT,
      comment_text TEXT,
      story_url TEXT,
      parent_id INTEGER,
      created_at_i BIGINT,
      _tags TEXT[],
      "objectID" VARCHAR(255) UNIQUE,
      _highlightResult JSONB,
      deleted BOOLEAN DEFAULT FALSE,
      saved_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    );
  `;
  
  // Crear tabla de artículos eliminados (para trackear objectIDs eliminados)
  const deletedArticlesQuery = `
    CREATE TABLE IF NOT EXISTS deleted_articles (
      id SERIAL PRIMARY KEY,
      "objectID" VARCHAR(255) UNIQUE NOT NULL,
      deleted_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    );
  `;
  
  // Agregar columna deleted si la tabla ya existe pero no tiene la columna
  const alterTableQuery = `
    DO $$ 
    BEGIN
      IF NOT EXISTS (SELECT 1 FROM information_schema.columns 
                     WHERE table_name='articles' AND column_name='deleted') THEN
        ALTER TABLE articles ADD COLUMN deleted BOOLEAN DEFAULT FALSE;
      END IF;
    END $$;
  `;
  
  try {
    await pool.query(articlesQuery);
    await pool.query(deletedArticlesQuery);
    await pool.query(alterTableQuery);
    console.log('✅ Tablas creadas o ya existen');
  } catch (error) {
    console.error('❌ Error al crear las tablas:', error);
  }
};

// Verificar si un artículo fue eliminado
const isArticleDeleted = async (objectID) => {
  if (!objectID) return false;
  
  try {
    // Verificar en tabla de eliminados
    const deletedQuery = 'SELECT "objectID" FROM deleted_articles WHERE "objectID" = $1';
    const deletedResult = await pool.query(deletedQuery, [objectID]);
    
    if (deletedResult.rows.length > 0) {
      return true;
    }
    
    // Verificar si existe en articles y está marcado como eliminado
    const articleQuery = 'SELECT deleted FROM articles WHERE "objectID" = $1';
    const articleResult = await pool.query(articleQuery, [objectID]);
    
    if (articleResult.rows.length > 0 && articleResult.rows[0].deleted) {
      return true;
    }
    
    return false;
  } catch (error) {
    console.error('❌ Error al verificar artículo eliminado:', error);
    return false;
  }
};

// Guardar un artículo
const saveArticle = async (article) => {
  // Verificar si el artículo fue eliminado antes de guardarlo
  const objectID = article.objectID || article.object_id;
  if (objectID && await isArticleDeleted(objectID)) {
    console.log(`⏭️  Artículo ${objectID} fue eliminado, no se guardará`);
    return null; // No guardar artículos eliminados
  }
  
  const query = `
    INSERT INTO articles (
      story_id, title, url, author, created_at, story_title,
      comment_text, story_url, parent_id, created_at_i,
      _tags, "objectID", _highlightResult, deleted
    )
    VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13, $14)
    ON CONFLICT ("objectID") 
    DO UPDATE SET
      title = EXCLUDED.title,
      url = EXCLUDED.url,
      story_url = EXCLUDED.story_url,
      saved_at = CURRENT_TIMESTAMP
    WHERE articles.deleted = FALSE
    RETURNING *;
  `;
  
  const values = [
    article.story_id || null,
    article.title || article.story_title || 'Sin título',
    article.url || article.story_url || null,
    article.author || null,
    article.created_at ? new Date(article.created_at) : null,
    article.story_title || null,
    article.comment_text || null,
    article.story_url || null,
    article.parent_id || null,
    article.created_at_i || null,
    article._tags || [],
    objectID || null,
    article._highlightResult ? JSON.stringify(article._highlightResult) : null,
    false // deleted siempre es false al guardar
  ];
  
  try {
    const result = await pool.query(query, values);
    
    // Si no hay resultado, puede ser porque el artículo existe pero está eliminado
    if (!result.rows[0] && objectID) {
      // Verificar si existe pero está eliminado
      const checkQuery = 'SELECT deleted FROM articles WHERE "objectID" = $1';
      const checkResult = await pool.query(checkQuery, [objectID]);
      
      if (checkResult.rows.length > 0 && checkResult.rows[0].deleted) {
        return null; // Artículo eliminado, no se guarda
      }
    }
    
    return result.rows[0] || null;
  } catch (error) {
    console.error('❌ Error al guardar artículo:', error);
    throw error;
  }
};

// Obtener todos los artículos (excluyendo eliminados)
const getAllArticles = async (page = 1, limit = 10) => {
  const offset = (page - 1) * limit;
  const query = `
    SELECT * FROM articles
    WHERE deleted = FALSE
    ORDER BY saved_at DESC
    LIMIT $1 OFFSET $2;
  `;
  
  try {
    const result = await pool.query(query, [limit, offset]);
    return result.rows;
  } catch (error) {
    console.error('❌ Error al obtener artículos:', error);
    throw error;
  }
};

// Contar total de artículos (excluyendo eliminados)
const countArticles = async () => {
  const query = 'SELECT COUNT(*) FROM articles WHERE deleted = FALSE';
  
  try {
    const result = await pool.query(query);
    return parseInt(result.rows[0].count);
  } catch (error) {
    console.error('❌ Error al contar artículos:', error);
    throw error;
  }
};

// Obtener artículo por ID (solo si no está eliminado)
const getArticleById = async (id) => {
  const query = 'SELECT * FROM articles WHERE id = $1 AND deleted = FALSE';
  
  try {
    const result = await pool.query(query, [id]);
    return result.rows[0];
  } catch (error) {
    console.error('❌ Error al obtener artículo:', error);
    throw error;
  }
};

// Eliminar un artículo (soft delete)
const deleteArticle = async (id) => {
  // Primero obtener el artículo para obtener su objectID
  // PostgreSQL convierte nombres de columnas a lowercase, así que usamos "objectid"
  const getQuery = 'SELECT "objectID" FROM articles WHERE id = $1 AND deleted = FALSE';
  
  try {
    const getResult = await pool.query(getQuery, [id]);
    
    if (getResult.rows.length === 0) {
      return null; // Artículo no encontrado o ya eliminado
    }
    
    // PostgreSQL devuelve en lowercase, pero usamos el nombre original
    const objectID = getResult.rows[0].objectID || getResult.rows[0].objectid;
    
    // Marcar como eliminado en la tabla articles
    const updateQuery = 'UPDATE articles SET deleted = TRUE WHERE id = $1 RETURNING *';
    const updateResult = await pool.query(updateQuery, [id]);
    
    // Guardar en tabla de eliminados para evitar que vuelva a aparecer
    if (objectID) {
      const insertDeletedQuery = `
        INSERT INTO deleted_articles ("objectID")
        VALUES ($1)
        ON CONFLICT ("objectID") DO NOTHING
      `;
      await pool.query(insertDeletedQuery, [objectID]);
    }
    
    return updateResult.rows[0];
  } catch (error) {
    console.error('❌ Error al eliminar artículo:', error);
    throw error;
  }
};

// Eliminar artículos antiguos (opcional)
const deleteOldArticles = async (daysOld = 30) => {
  const query = `
    DELETE FROM articles
    WHERE saved_at < NOW() - INTERVAL '${daysOld} days';
  `;
  
  try {
    const result = await pool.query(query);
    return result.rowCount;
  } catch (error) {
    console.error('❌ Error al eliminar artículos antiguos:', error);
    throw error;
  }
};

module.exports = {
  createTable,
  saveArticle,
  getAllArticles,
  countArticles,
  getArticleById,
  deleteArticle,
  deleteOldArticles,
  isArticleDeleted
};

