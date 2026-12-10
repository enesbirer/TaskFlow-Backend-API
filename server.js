const app = require('./src/app');

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`TaskFlow API sunucusu http://localhost:${PORT} adresinde çalışıyor.`);
});
