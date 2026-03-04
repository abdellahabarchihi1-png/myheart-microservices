const Prescription = require('../model/Prescription');
const getAll = () => Prescription.findAll();
const getById = (id) => Prescription.findByPk(id);
const create = (data) => Prescription.create(data);
const update = async (id, data) => { await Prescription.update(data, { where: { id } }); return Prescription.findByPk(id); };
const remove = (id) => Prescription.destroy({ where: { id } });
module.exports = { getAll, getById, create, update, remove };
