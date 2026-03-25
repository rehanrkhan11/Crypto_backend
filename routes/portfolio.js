const express = require('express');
const router = express.Router();
const Portfolio = require('../models/Portfolio');
const Crypto = require('../models/Crypto');

// GET full portfolio with current prices
router.get('/', async (req, res) => {
  try {
    const holdings = await Portfolio.find();
    const cryptos = await Crypto.find();

    const cryptoMap = {};
    cryptos.forEach((c) => {
      cryptoMap[c.symbol] = c;
    });

    const portfolio = holdings
      .map((h) => {
        const crypto = cryptoMap[h.symbol];
        if (!crypto) return null;
        return {
          ...crypto.toObject(),
          portfolioAmount: h.amount,
          portfolioValue: parseFloat((h.amount * crypto.price).toFixed(2)),
        };
      })
      .filter(Boolean);

    const totalValue = portfolio.reduce((acc, p) => acc + p.portfolioValue, 0);
    res.json({ portfolio, totalValue: parseFloat(totalValue.toFixed(2)) });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// POST add or update holding
router.post('/', async (req, res) => {
  try {
    const { symbol, amount } = req.body;
    if (!symbol || amount === undefined) {
      return res.status(400).json({ message: 'symbol and amount are required' });
    }
    const holding = await Portfolio.findOneAndUpdate(
      { symbol: symbol.toUpperCase() },
      { amount: parseFloat(amount) },
      { upsert: true, new: true }
    );
    res.status(201).json(holding);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// DELETE holding
router.delete('/:symbol', async (req, res) => {
  try {
    await Portfolio.findOneAndDelete({ symbol: req.params.symbol.toUpperCase() });
    res.json({ message: 'Holding removed' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// POST seed default portfolio
router.post('/seed', async (req, res) => {
  try {
    await Portfolio.deleteMany({});
    const defaults = [
      { symbol: 'BTC', amount: 0.5 },
      { symbol: 'ETH', amount: 5 },
      { symbol: 'SOL', amount: 25 },
      { symbol: 'ADA', amount: 1000 },
    ];
    await Portfolio.insertMany(defaults);
    res.status(201).json({ message: 'Portfolio seeded' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;
