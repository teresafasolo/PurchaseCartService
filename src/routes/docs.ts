import { Router } from 'express';
import swaggerUi from 'swagger-ui-express';
import openapi from '../docs/openapi.json';

const router = Router();

router.use('/', swaggerUi.serve);
router.get('/', swaggerUi.setup(openapi));

router.get('/openapi.json', (_req, res) => {
  res.json(openapi);
});

export default router;
