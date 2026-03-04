const LabResult = require('../model/LabResult');
const getAll = () => LabResult.find();
const getById = (id) => LabResult.findById(id);
const create = (data) => LabResult.create(data);
const update = (id, data) => LabResult.findByIdAndUpdate(id, data, { new: true });
const remove = (id) => LabResult.findByIdAndDelete(id);
module.exports = { getAll, getById, create, update, remove };
