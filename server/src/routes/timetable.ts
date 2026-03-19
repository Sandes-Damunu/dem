// ============================================================
// server/src/routes/timetable.ts
// ============================================================
import { Router } from 'express';
import * as ctrl  from '../controllers/timetableController';

const router = Router();

router.get('/',      ctrl.getAll);
router.get('/:day',  ctrl.getByDay);
router.post('/',     ctrl.addSlot);
router.put('/:id',   ctrl.updateSlot);
router.delete('/:id',ctrl.deleteSlot);

export default router;
