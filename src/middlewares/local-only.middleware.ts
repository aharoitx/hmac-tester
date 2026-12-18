import { NextFunction, Request, Response } from 'express';
import logger from '../logger';

const LOOPBACK_ADDRESSES = ['127.0.0.1', '::1', '::ffff:127.0.0.1'];

/**
 * Allow a request only when it comes from this machine.
 *
 * Requests that arrive through the Ngrok tunnel also reach Express from
 * localhost, but Ngrok adds the x-forwarded-for header, so they are rejected.
 */
export function localOnly(
  req: Request,
  res: Response,
  next: NextFunction
): void {
  const remoteAddress = req.socket?.remoteAddress ?? '';
  const forwarded = req.headers['x-forwarded-for'] !== undefined;

  if (!LOOPBACK_ADDRESSES.includes(remoteAddress) || forwarded) {
    logger.warning('Rejected a request to a local-only endpoint.', {
      code: 'LOCAL_ONLY_REJECTED',
      context: { path: req.originalUrl }
    });
    res.status(403).json({
      success: false,
      error: 'This endpoint is only available from localhost.'
    });
    return;
  }

  next();
}
