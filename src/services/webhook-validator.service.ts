import crypto from 'node:crypto';
import logger from '../logger';
import { IBitPayWebhookValidationResult } from '../interfaces';

class WebhookValidatorServiceImpl {
  /**
   * Validate a webhook by signing the body with the key and comparing the
   * header to the result.
   *
   * @param signingKey Signing key
   * @param body Webhook body
   * @param header Webhook x-signature header
   * @return comparison
   */
  async validateWebhook(
    signingKey: string,
    body: string,
    header: string
  ): Promise<IBitPayWebhookValidationResult | undefined> {
    try {
      const hmac = crypto.createHmac('sha256', signingKey);
      hmac.update(body);
      const calculated = hmac.digest('base64');

      const expected = Buffer.from(calculated);
      const received = Buffer.from(header);

      // Only the result goes back to the caller. The calculated signature is
      // never returned, so this endpoint cannot be used to sign other payloads.
      const result: IBitPayWebhookValidationResult = {
        validated:
          expected.length === received.length &&
          crypto.timingSafeEqual(expected, received)
      };

      return result;
    } catch (err: unknown) {
      if (err instanceof Error) {
        logger.error('Could validate webhook.', {
          code: 'WEBHOOK_VALIDATE_FAIL',
          context: {
            error: err.message
          }
        });
      }
    }

    return undefined;
  }
}

export const WebhookValidatorService = new WebhookValidatorServiceImpl();
