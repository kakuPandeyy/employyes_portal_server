// Import dependencies
import express from 'express';

import cors from 'cors';

// Import route modules
import loginRoutes from './routes/loginRoutes.js';
import apiRoutes from './routes/apiRoutes.js';
import dotenv from 'dotenv';

// Middleware setup

dotenv.config();

const app = express();

app.use(cors()); // cross orign resource Sharing

app.use(express.json()); // automatically parse incoming JSON data from HTTP request bodies and make it available as req.body.

app.use(express.urlencoded({ extended: true }));
//connect to database by mongoose


// API Routes
// Authentication routes (e.g., register, login)

app.use('/auth', loginRoutes);


app.use('/api', apiRoutes);


const PORT = process.env.PORT || 5000; // Use port from .env or default to 5000
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
