import express from 'express';
import dotenv from 'dotenv';
import bodyParser from 'body-parser';
import mongoose from 'mongoose';
import cors from './middlewares/cors.js';
import logger from './middlewares/logger.js';
import { notFound, errorHandler } from './middlewares/error.js';
import routes from './routes/index.js';

dotenv.config();

const { PORT = 3005, API_URL = 'http://127.0.0.1', MONGODB_URI } = process.env;

const app = express();

app.use(cors);
app.use(logger);
app.use(bodyParser.json());
app.use('/', routes);
app.use(notFound);
app.use(errorHandler);

mongoose
  .connect(MONGODB_URI)
  .then(() => {
    app.listen(PORT, '127.0.0.1', () => {
      console.log(`Ссылка на сервер: ${API_URL}:${PORT}`);
    });
  })
  .catch((err) => {
    console.log(err.message);
  });
