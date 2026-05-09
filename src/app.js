const express = require('express');
const orderRoutes = require('./routes/orders');

const app = express();
app.use(express.json());
app.use('/orders', orderRoutes);

module.exports = app;

if (require.main === module) {
  const PORT = process.env.PORT || 3000;
  app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
  });
}
