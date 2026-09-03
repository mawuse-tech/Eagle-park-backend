import express from 'express';

import { authenticate, authorize } from '../middleware/authMiddleware.js';

const router = express.Router();

router.get('/', authenticate, authorize('admin'), (request, response) => {
  response.status(200).json({
    message: 'Admin',
  });
});

export default router;
