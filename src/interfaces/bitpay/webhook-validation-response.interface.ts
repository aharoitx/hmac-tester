import { IBitPayWebhookValidationResult } from '../../interfaces';

export interface IBitPayWebhookValidationResponse {
  event: string;
  body: string;
  validation?: IBitPayWebhookValidationResult | undefined;
}
