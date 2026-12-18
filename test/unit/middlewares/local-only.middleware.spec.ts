import chai, { expect } from 'chai';
import Sinon from 'sinon';
import sinonChai from 'sinon-chai';
import { Request, Response } from 'express';
import { localOnly } from '../../../src/middlewares/local-only.middleware';

chai.use(sinonChai);

function buildRequest(remoteAddress: string, headers: object = {}): Request {
  return {
    socket: { remoteAddress },
    headers,
    originalUrl: '/bitpay/createPayout'
  } as unknown as Request;
}

function buildResponse(): Response {
  const res: Partial<Response> = {};
  res.status = Sinon.stub().returns(res);
  res.json = Sinon.stub().returns(res);
  return res as Response;
}

describe('localOnly middleware', () => {
  afterEach(() => {
    Sinon.restore();
  });

  it('should allow a request from localhost', () => {
    const next = Sinon.stub();
    const res = buildResponse();

    localOnly(buildRequest('127.0.0.1'), res, next);

    expect(next.callCount).to.equal(1);
    expect((res.status as Sinon.SinonStub).callCount).to.equal(0);
  });

  it('should reject a request from another machine', () => {
    const next = Sinon.stub();
    const res = buildResponse();

    localOnly(buildRequest('10.0.0.8'), res, next);

    expect(next.callCount).to.equal(0);
    expect(res.status).to.have.been.calledWith(403);
  });

  it('should reject a request that came through the Ngrok tunnel', () => {
    const next = Sinon.stub();
    const res = buildResponse();

    localOnly(
      buildRequest('127.0.0.1', { 'x-forwarded-for': '203.0.113.5' }),
      res,
      next
    );

    expect(next.callCount).to.equal(0);
    expect(res.status).to.have.been.calledWith(403);
  });
});
