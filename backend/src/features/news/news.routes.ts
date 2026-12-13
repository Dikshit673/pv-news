import { Router } from 'express';

import { getHeadlines } from './news.controller.js';

const router = Router();

router.get('/', getHeadlines);

export default router;
