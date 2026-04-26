const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const dotenv = require('dotenv');

// Load env vars
dotenv.config();

const app = express();

// Body parser
app.use(express.json());

// Enable CORS
app.use(cors());

// Route files
const contactRoutes = require('./routes/contact');

// Mount routers
app.use('/api/contact', contactRoutes);

const PORT = process.env.PORT || 5000;

// Connect to database
mongoose.connect(process.env.MONGODB_URI)
    .then(() => {
        console.log(`MongoDB Connected`);
        app.listen(PORT, () => {
            console.log(`Server running on port ${PORT}`);
        });
    })
    .catch((err) => {
        console.error(`Error connecting to MongoDB: ${err.message}`);
        process.exit(1);
    });
