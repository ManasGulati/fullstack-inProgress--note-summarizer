import { Router } from 'express';
import { createShare, getShared } from '../controllers/share.controller';
import { requireAuth } from '../middlewares/auth.middleware';

const router = Router();

router.post('/:id', requireAuth, createShare);
router.post('/ai/:id', requireAuth, (req, res, next) => import('../controllers/share.controller').then(m => m.createShareAi(req, res).catch(next)) as any);
router.get('/:shareId', getShared);

export default router;
