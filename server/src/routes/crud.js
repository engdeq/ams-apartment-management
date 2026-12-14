import { Router } from 'express';

// Generic REST routes for one model: GET / , GET /:id , POST / , PUT /:id , DELETE /:id
export function crud(Model) {
  const r = Router();

  r.get('/', async (req, res, next) => {
    try {
      const { q, status, limit = 500 } = req.query;
      const filter = {};
      if (status) filter.status = status;
      let docs = await Model.find(filter).sort({ createdAt: -1 }).limit(Number(limit));
      if (q) {
        const s = String(q).toLowerCase();
        docs = docs.filter((d) => JSON.stringify(d.toJSON()).toLowerCase().includes(s));
      }
      res.json(docs);
    } catch (e) { next(e); }
  });

  r.get('/:id', async (req, res, next) => {
    try {
      const doc = await Model.findById(req.params.id);
      if (!doc) return res.status(404).json({ message: 'Not found' });
      res.json(doc);
    } catch (e) { next(e); }
  });

  r.post('/', async (req, res, next) => {
    try { res.status(201).json(await Model.create(req.body)); } catch (e) { next(e); }
  });

  r.put('/:id', async (req, res, next) => {
    try {
      const doc = await Model.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
      if (!doc) return res.status(404).json({ message: 'Not found' });
      res.json(doc);
    } catch (e) { next(e); }
  });

  r.delete('/:id', async (req, res, next) => {
    try {
      const doc = await Model.findByIdAndDelete(req.params.id);
      if (!doc) return res.status(404).json({ message: 'Not found' });
      res.json({ ok: true });
    } catch (e) { next(e); }
  });

  return r;
}
