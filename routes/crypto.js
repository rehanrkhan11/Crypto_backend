const express = require('express');
const router = express.Router();
const Crypto = require('../models/Crypto');

const seedData = [
  {
    rank: 1,
    name: 'Bitcoin',
    symbol: 'BTC',
    icon: '₿',
    price: 67234.56,
    change24h: 2.45,
    marketCap: 1318000000000,
    sparklineData: [65000, 64500, 66000, 65800, 67000, 66500, 67234],
  },
  {
    rank: 2,
    name: 'Ethereum',
    symbol: 'ETH',
    icon: 'Ξ',
    price: 3456.78,
    change24h: -1.23,
    marketCap: 415000000000,
    sparklineData: [3500, 3480, 3520, 3490, 3470, 3450, 3456],
  },
  {
    rank: 3,
    name: 'Tether',
    symbol: 'USDT',
    icon: '₮',
    price: 1.0,
    change24h: 0.01,
    marketCap: 98000000000,
    sparklineData: [1.0, 0.999, 1.001, 1.0, 0.999, 1.0, 1.0],
  },
  {
    rank: 4,
    name: 'BNB',
    symbol: 'BNB',
    icon: 'B',
    price: 589.23,
    change24h: 3.67,
    marketCap: 87000000000,
    sparklineData: [570, 575, 580, 578, 585, 590, 589],
  },
  {
    rank: 5,
    name: 'Solana',
    symbol: 'SOL',
    icon: '◎',
    price: 145.67,
    change24h: 5.89,
    marketCap: 65000000000,
    sparklineData: [138, 140, 142, 141, 144, 146, 145],
  },
  {
    rank: 6,
    name: 'XRP',
    symbol: 'XRP',
    icon: 'X',
    price: 0.5234,
    change24h: -2.45,
    marketCap: 28000000000,
    sparklineData: [0.54, 0.535, 0.53, 0.528, 0.525, 0.52, 0.523],
  },
  {
    rank: 7,
    name: 'USD Coin',
    symbol: 'USDC',
    icon: 'U',
    price: 0.9998,
    change24h: 0.02,
    marketCap: 27000000000,
    sparklineData: [1.0, 0.999, 1.0, 0.9998, 1.0, 0.999, 0.9998],
  },
  {
    rank: 8,
    name: 'Cardano',
    symbol: 'ADA',
    icon: 'A',
    price: 0.4567,
    change24h: 1.34,
    marketCap: 16000000000,
    sparklineData: [0.45, 0.448, 0.452, 0.455, 0.458, 0.46, 0.456],
  },
];

// GET all cryptos (seed if empty)
router.get('/', async (req, res) => {
  try {
    let cryptos = await Crypto.find().sort({ rank: 1 });
    if (cryptos.length === 0) {
      cryptos = await Crypto.insertMany(seedData);
    }
    res.json(cryptos);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// GET single crypto by symbol
router.get('/:symbol', async (req, res) => {
  try {
    const crypto = await Crypto.findOne({ symbol: req.params.symbol.toUpperCase() });
    if (!crypto) return res.status(404).json({ message: 'Crypto not found' });
    res.json(crypto);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// POST seed/reset data
router.post('/seed', async (req, res) => {
  try {
    await Crypto.deleteMany({});
    const cryptos = await Crypto.insertMany(seedData);
    res.status(201).json({ message: 'Seeded successfully', count: cryptos.length });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;
