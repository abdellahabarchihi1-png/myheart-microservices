const router = require('express').Router();
const ctrl   = require('../controller/prescriptionController');
const axios  = require('axios');

const auth = async (req, res, next) => {
  try {
    await axios.get(`${process.env.AUTH_SERVICE_URL}/auth/verify`, {
      headers: { authorization: req.headers.authorization }
    });
    next();
  } catch {
    res.status(401).json({ message: 'Unauthorized' });
  }
};

router.get('/',    auth, ctrl.getAll);
router.get('/:id', auth, ctrl.getById);
router.post('/',   auth, ctrl.create);
router.put('/:id', auth, ctrl.update);
router.delete('/:id', auth, ctrl.remove);

module.exports = router;