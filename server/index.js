const express = require('express');
const cors = require('cors');
const menuData = require('./menu.json');

const app = express();
const PORT = 5000;

app.use(cors());

// Note: We don't even need the "app.use('/images'...)" line anymore!

app.get('/', (req, res) => {
  res.send('Cafe Backend is Running!');
});

app.get('/api/menu', (req, res) => {
  const menuWithImages = menuData.map(item => ({
    ...item,
    // CHANGE: Just send the filename. The frontend will handle the rest.
    image: item.image 
  }));
  res.json(menuWithImages);
});

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});