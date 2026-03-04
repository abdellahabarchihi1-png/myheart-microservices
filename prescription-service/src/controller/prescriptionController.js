const svc = require('../service/prescriptionService');
const getAll = async (req, res) => { try { res.json({ success: true, data: await svc.getAll() }); } catch (e) { res.status(500).json({ success: false, message: e.message }); } };
const getById = async (req, res) => { try { const p = await svc.getById(req.params.id); if (!p) return res.status(404).json({ success: false, message: 'Not found' }); res.json({ success: true, data: p }); } catch (e) { res.status(500).json({ success: false, message: e.message }); } };
const create = async (req, res) => { try { res.status(201).json({ success: true, data: await svc.create(req.body) }); } catch (e) { res.status(400).json({ success: false, message: e.message }); } };
const update = async (req, res) => { try { res.json({ success: true, data: await svc.update(req.params.id, req.body) }); } catch (e) { res.status(400).json({ success: false, message: e.message }); } };
const remove = async (req, res) => { try { await svc.remove(req.params.id); res.json({ success: true, message: 'Deleted' }); } catch (e) { res.status(500).json({ success: false, message: e.message }); } };
module.exports = { getAll, getById, create, update, remove };
