# BitPay Webhook Validator

## Overview

This project can be used to create invoices, refunds, payouts, and other
resources, and will listen for webhooks. It utilizes [Ngrok](https://ngrok.com/)
to create a temporary public tunnel to your local application.

> NOTE: Do not run this on a public server. It creates resources, albeit in the
> test environment and this application does not have any authentication. It is
> intended for testing ONLY.
>
> The app only starts with the BitPay Test environment. The `/bitpay/*`
> endpoints only accept requests from this machine, not through the Ngrok
> tunnel. The webhook validator never returns or logs your tokens or the
> calculated signature, only the validation result.

## To-do

- Improve exception chain
- Add more endpoints

## Prerequisites

- Node.js >= 18
- Ngrok account
  - Add a static domain under Cloud Edge > Domains
  - Enable Full Capture under Settings > Account > Observability

## Environment Variables

| Environment Variable | Description                                               |
| -------------------- | --------------------------------------------------------- |
| EXPRESS_PORT         | Port to run express on, defaults to 3001                  |
| NGROK_AUTHTOKEN      | Ngrok token                                               |
| NGROK_DOMAIN         | Ngrok domain, defaults to empty string for dynamic domain |

## Configuration

- Create a working Node.js BitPay.config.json in the `secure/` directory
- Copy `.env.sample` to `.env`
- Populate the `NGROK_AUTHTOKEN` environment variable in `.env`
- Populate the `NGROK_DOMAIN` environment variable in `.env`
- Start the application with `npm run start`

## Endpoints

The following endpoints are available. Note that this is not a RESTful API, so
the endpoints are semantic.

| Endpoint                              | Description                                                                |
| ------------------------------------- | -------------------------------------------------------------------------- |
| POST /bitpay/createInvoice            | Create an invoice                                                          |
| POST /bitpay/createAndPayInvoice      | Create and pay an invoice                                                  |
| POST /bitpay/refundInvoice/:invoiceId | Create a refund                                                            |
| POST /bitpay/createPayout             | Create a payout                                                            |
| POST /bitpay/inviteRecipient          | Invite a payout recipient - requires a JSON body with an "email" property. |
| GET /health                           | Simple health check                                                        |
| POST /webhook-validator               | Used for validating inbound webhooks                                       |

Review the console for webhook validations, which should have output like this:

```javascript
{
  event: 'invoice_completed',
  body: '{"data":{"id":"LXXgiWHZuKbt9yurP5RpMQ","status":"complete", ...},"event":{"name":"invoice_completed","code":1006,"timestamp":1720196481452}}',
  validation: {
    validated: true
  }
}
```
