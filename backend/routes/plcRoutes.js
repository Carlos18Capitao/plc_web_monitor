const express = require('express');
const router = express.Router();
const plcService = require('../services/plcService');




// GET /api/plc/status - Retorna o último estado lido do PLC
router.get('/status', (req, res) => {
  res.json(plcService.getStatus());
});

// POST /api/plc/command - Envia comando para uma tag (ligar, desligar, reset, refFreq)
router.post('/command', async (req, res) => {
  const { tag, value } = req.body;

  if (!tag || value === undefined) {
    return res.status(400).json({ error: 'Informe "tag" e "value".' });
  }

  try {
    const result = await plcService.writeTag(tag, value);
    res.json({ success: true, result });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

module.exports = router;
