import { Request, Response, NextFunction } from 'express';
import { verifyJwt } from '../services/token.service';

export function requireAuth(req: Request, res: Response, next: NextFunction) {
  const auth = req.headers.authorization;
  if (!auth || !auth.startsWith('Bearer ')) {
    return res.status(401).json({ error: 'Unauthorized' });
  }
  const token = auth.slice(7);
  const payload = verifyJwt<{ userId: string }>(token);
  if (!payload || !payload.userId) return res.status(401).json({ error: 'Unauthorized' });
  req.userId = payload.userId;
  next();
}
