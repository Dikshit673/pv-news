import { Router } from 'express';

import {
  ensureDatabase,
  requireAuth,
} from '@/features/auth/auth.middleware.js';

import {
  createSavedStory,
  getSavedStories,
  removeSavedStory,
} from './savedStories.controller.js';

const router = Router();

router.use(requireAuth, ensureDatabase);
router.get('/', getSavedStories);
router.post('/', createSavedStory);
router.delete('/:id', removeSavedStory);

export default router;
