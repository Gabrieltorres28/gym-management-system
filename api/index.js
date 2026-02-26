// Entry point para Vercel Serverless Functions
// Exporta la app de Express sin llamar a listen()
const app = require('../src/server');

module.exports = app;
