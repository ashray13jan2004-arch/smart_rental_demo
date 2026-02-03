const express = require('express');
const cors = require('cors');
const authRoutes = require('./routes/auth');
const listingRoutes = require('./routes/listings');
const recommendationRoutes = require('./routes/recommendation');
const trustRoutes = require('./routes/trust');
const agreementRoutes = require('./routes/agreement');
const paymentRoutes = require('./routes/payment');

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

app.use('/api/auth', authRoutes);
app.use('/api/listings', listingRoutes);
app.use('/api/recommendations', recommendationRoutes);
app.use('/api/trust', trustRoutes);
app.use('/api/agreement', agreementRoutes);
app.use('/api/payment', paymentRoutes);

app.get('/api/health', (req, res) => res.json({ ok: true }));

app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));
