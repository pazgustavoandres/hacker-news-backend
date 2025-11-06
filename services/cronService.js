const cron = require('node-cron');
const hackerNewsService = require('./hackerNewsService');

// Ejecutar cada hora (a los minutos 0 de cada hora)
const startCronJob = () => {
  console.log('⏰ Tarea programada iniciada: se ejecutará cada hora');
  
  // Ejecutar inmediatamente al inicio
  console.log('🔄 Ejecutando primera búsqueda de artículos...');
  hackerNewsService.saveArticlesToDatabase()
    .then(() => {
      console.log('✅ Primera búsqueda completada');
    })
    .catch((error) => {
      console.error('❌ Error en la primera búsqueda:', error);
    });
  
  // Programar ejecución cada hora (a los minutos 0)
  cron.schedule('0 * * * *', () => {
    console.log('🔄 Ejecutando búsqueda programada de artículos...');
    hackerNewsService.saveArticlesToDatabase()
      .then(() => {
        console.log('✅ Búsqueda programada completada');
      })
      .catch((error) => {
        console.error('❌ Error en la búsqueda programada:', error);
      });
  });
  
  console.log('✅ Cron job configurado: se ejecutará cada hora a los minutos 0');
};

module.exports = {
  startCronJob
};

