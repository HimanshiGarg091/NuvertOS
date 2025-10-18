const { Router } = require('express');
const compoundsRouter = require('./compounds');

const router = Router();

router.use('/compounds', compoundsRouter);

module.exports = router;



