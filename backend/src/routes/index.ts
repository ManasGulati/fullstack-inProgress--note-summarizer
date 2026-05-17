import { Router } from 'express';
import authRoutes from './auth.routes';
import passwordRoutes from './password.routes';
import categoriesRoutes from './categories.routes';
import notesRoutes from './notes.routes';
import aiRoutes from './ai.routes';
import shareRoutes from './share.routes';
import dashboardRoutes from './dashboard.routes';

const router = Router();

router.get('/health', (_req, res) => {
  res.json({ status: 'ok' });
});

router.use('/auth', authRoutes);
router.use('/password', passwordRoutes);
router.use('/categories', categoriesRoutes);
router.use('/notes', notesRoutes);
router.use('/notes', aiRoutes);
router.use('/shared', shareRoutes);
router.use('/dashboard', dashboardRoutes);

export default router;
