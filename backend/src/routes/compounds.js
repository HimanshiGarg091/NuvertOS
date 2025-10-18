const { Router } = require('express');
const { body, param, query } = require('express-validator');
const controller = require('../controllers/compoundsController');

const router = Router();

// GET /api/compounds?page=1&limit=10
router.get(
  '/',
  [
    query('page').optional().isInt({ min: 1 }).toInt(),
    query('limit').optional().isInt({ min: 1, max: 100 }).toInt(),
  ],
  controller.listCompounds
);

// GET /api/compounds/:id
router.get(
  '/:id',
  [param('id').isInt({ min: 1 }).toInt()],
  controller.getCompound
);

// POST /api/compounds
router.post(
  '/',
  [
    body('CompoundName').isString().trim().isLength({ min: 1 }),
    body('strImageSource').optional().isString().trim().isLength({ min: 1 }),
    body('CompoundDescription').optional().isString().trim(),
    body('dateModified').optional().isISO8601().toDate(),
  ],
  controller.createCompound
);

// PUT /api/compounds/:id
router.put(
  '/:id',
  [
    param('id').isInt({ min: 1 }).toInt(),
    body('CompoundName').optional().isString().trim().isLength({ min: 1 }),
    body('strImageSource').optional().isString().trim(),
    body('CompoundDescription').optional().isString().trim(),
    body('dateModified').optional().isISO8601().toDate(),
  ],
  controller.updateCompound
);

// DELETE /api/compounds/:id
router.delete(
  '/:id',
  [param('id').isInt({ min: 1 }).toInt()],
  controller.deleteCompound
);

module.exports = router;



