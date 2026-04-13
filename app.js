const express = require('express');
const cors = require('cors');
const classifyRoutes = require('./routes/route');
const errorMiddleware = require('./middleware/errorMiddleware');

const app = express();

app.use(cors());
app.use(express.json());
app.use('/api', classifyRoutes);
app.use(errorMiddleware);

app.listen(7000, () => {
  console.log('Server is running on port 7000');
});
module.exports = app;