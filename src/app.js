const express = require('express');
const logger = require('./middleware/logger');
const taskRoutes = require('./routes/taskRoutes');

const app = express();

app.use(logger);
app.use(express.json());

app.use('/api/tasks', taskRoutes);

app.use((req, res) => {
  res.status(404).json({ message: 'İstek yapılan endpoint bulunamadı.' });
});

app.use((err, req, res, next) => {
  if (err instanceof SyntaxError && err.status === 400 && 'body' in err) {
    return res.status(400).json({ message: 'Geçersiz JSON formatı gönderildi.' });
  }

  console.error(err);
  return res.status(500).json({ message: 'Sunucu tarafında beklenmeyen bir hata oluştu.' });
});

module.exports = app;
