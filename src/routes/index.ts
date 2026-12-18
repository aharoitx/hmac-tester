import express from 'express';
import bitpayRoutes from './bitpay.routes';
import healthRoutes from './health.routes';
import webhookValidatorRoutes from './webhook-validator.routes';
import { localOnly } from '../middlewares/local-only.middleware';

const router = express.Router();

router.get('/', (_req: express.Request, res: express.Response) => {
  res.status(200).end();
});

// Invoices, refunds and payouts can only be created from this machine.
router.use('/bitpay', localOnly, bitpayRoutes);
router.use('/health', healthRoutes);
router.use('/webhook-validator', webhookValidatorRoutes);

export default router;
