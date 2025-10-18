const { validationResult } = require('express-validator');
const { Compound } = require('../../models');

function getPagination(query) {
  const page = Number.isInteger(query.page) ? query.page : 1;
  const limit = Number.isInteger(query.limit) ? query.limit : 10;
  const offset = (page - 1) * limit;
  return { page, limit, offset };
}

exports.listCompounds = async (req, res, next) => {
  try {
    console.log('🔍 listCompounds called with query:', req.query);
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      console.log('❌ Validation errors:', errors.array());
      return res.status(400).json({ errors: errors.array() });
    }
    // If page or limit is provided use pagination, otherwise return all rows
    const hasPagination = ('page' in req.query) || ('limit' in req.query);
    if (hasPagination) {
      const { limit, offset, page } = getPagination(req.query);
      console.log('📊 Pagination params:', { limit, offset, page });
      const { count, rows } = await Compound.findAndCountAll({
        attributes: ['id', 'CompoundName', 'CompoundDescription', 'strImageSource', 'dateModified'],
        limit,
        offset,
        order: [['id', 'ASC']],
      });
      console.log('✅ Found compounds (paginated):', { count, rowsLength: rows.length });
      return res.json({
        data: rows,
        pagination: { page, limit, total: count, totalPages: Math.ceil(count / limit) },
      });
    }

    const rows = await Compound.findAll({
      attributes: ['id', 'CompoundName', 'CompoundDescription', 'strImageSource', 'dateModified'],
      order: [['id', 'ASC']],
    });
    console.log('✅ Found compounds (all):', { count: rows.length });
    res.json({ data: rows, pagination: { page: 1, limit: rows.length, total: rows.length, totalPages: 1 } });
  } catch (err) {
    console.error('❌ Error in listCompounds:', err.message);
    console.error('❌ Full error:', err);
    next(err);
  }
};

exports.getCompound = async (req, res, next) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }
    const compound = await Compound.findByPk(req.params.id, {
      attributes: ['id', 'CompoundName', 'CompoundDescription', 'strImageSource', 'dateModified']
    });
    if (!compound) return res.status(404).json({ error: 'Compound not found' });
    res.json(compound);
  } catch (err) {
    next(err);
  }
};

exports.createCompound = async (req, res, next) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }
  const { CompoundName, CompoundDescription, strImageSource, dateModified } = req.body;
  const created = await Compound.create({ CompoundName, CompoundDescription, strImageSource, dateModified });
    res.status(201).json(created);
  } catch (err) {
    next(err);
  }
};

exports.updateCompound = async (req, res, next) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }
    const { id } = req.params;
    const compound = await Compound.findByPk(id);
    if (!compound) return res.status(404).json({ error: 'Compound not found' });
  const { CompoundName, CompoundDescription, strImageSource, dateModified } = req.body;
  if (CompoundName !== undefined) compound.CompoundName = CompoundName;
  if (CompoundDescription !== undefined) compound.CompoundDescription = CompoundDescription;
  if (strImageSource !== undefined) compound.strImageSource = strImageSource;
  if (dateModified !== undefined) compound.dateModified = dateModified;
    await compound.save();
    res.json(compound);
  } catch (err) {
    next(err);
  }
};

exports.deleteCompound = async (req, res, next) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }
    const { id } = req.params;
    const deleted = await Compound.destroy({ where: { id } });
    if (!deleted) return res.status(404).json({ error: 'Compound not found' });
    res.status(204).send();
  } catch (err) {
    next(err);
  }
};



