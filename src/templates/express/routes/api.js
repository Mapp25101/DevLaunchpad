/**
 * API Routes
 * Definice všech API endpointů
 */

const express = require('express');
const router = express.Router();

// In-memory storage pro demo účely
let items = [
  { id: 1, name: 'Položka 1', createdAt: new Date().toISOString() },
  { id: 2, name: 'Položka 2', createdAt: new Date().toISOString() },
];

let nextId = 3;

/**
 * GET /api
 * Informace o API
 */
router.get('/', (req, res) => {
  res.json({
    message: 'Vítej v {{ projectName }} API!',
    version: '1.0.0',
    endpoints: {
      'GET /api/items': 'Seznam všech položek',
      'GET /api/items/:id': 'Detail položky',
      'POST /api/items': 'Vytvoření nové položky',
      'PUT /api/items/:id': 'Aktualizace položky',
      'DELETE /api/items/:id': 'Smazání položky',
    },
  });
});

/**
 * GET /api/items
 * Vrátí seznam všech položek
 */
router.get('/items', (req, res) => {
  res.json({
    success: true,
    count: items.length,
    data: items,
  });
});

/**
 * GET /api/items/:id
 * Vrátí detail jedné položky
 */
router.get('/items/:id', (req, res) => {
  const item = items.find((i) => i.id === parseInt(req.params.id));
  
  if (!item) {
    return res.status(404).json({
      success: false,
      error: 'Položka nenalezena',
    });
  }
  
  res.json({
    success: true,
    data: item,
  });
});

/**
 * POST /api/items
 * Vytvoří novou položku
 */
router.post('/items', (req, res) => {
  const { name } = req.body;
  
  if (!name) {
    return res.status(400).json({
      success: false,
      error: 'Pole "name" je povinné',
    });
  }
  
  const newItem = {
    id: nextId++,
    name,
    createdAt: new Date().toISOString(),
  };
  
  items.push(newItem);
  
  res.status(201).json({
    success: true,
    data: newItem,
  });
});

/**
 * PUT /api/items/:id
 * Aktualizuje existující položku
 */
router.put('/items/:id', (req, res) => {
  const index = items.findIndex((i) => i.id === parseInt(req.params.id));
  
  if (index === -1) {
    return res.status(404).json({
      success: false,
      error: 'Položka nenalezena',
    });
  }
  
  const { name } = req.body;
  
  if (!name) {
    return res.status(400).json({
      success: false,
      error: 'Pole "name" je povinné',
    });
  }
  
  items[index] = {
    ...items[index],
    name,
    updatedAt: new Date().toISOString(),
  };
  
  res.json({
    success: true,
    data: items[index],
  });
});

/**
 * DELETE /api/items/:id
 * Smaže položku
 */
router.delete('/items/:id', (req, res) => {
  const index = items.findIndex((i) => i.id === parseInt(req.params.id));
  
  if (index === -1) {
    return res.status(404).json({
      success: false,
      error: 'Položka nenalezena',
    });
  }
  
  const deleted = items.splice(index, 1)[0];
  
  res.json({
    success: true,
    data: deleted,
  });
});

module.exports = router;
