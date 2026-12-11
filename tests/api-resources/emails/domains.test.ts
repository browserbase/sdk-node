// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import Browserbase from '@browserbasehq/sdk';
import { Response } from 'node-fetch';

const client = new Browserbase({
  apiKey: 'My API Key',
  baseURL: process.env['TEST_API_BASE_URL'] ?? 'http://127.0.0.1:4010',
});

describe('resource domains', () => {
  test('create: only required params', async () => {
    const responsePromise = client.emails.domains.create({ domain: 'x' });
    const rawResponse = await responsePromise.asResponse();
    expect(rawResponse).toBeInstanceOf(Response);
    const response = await responsePromise;
    expect(response).not.toBeInstanceOf(Response);
    const dataAndResponse = await responsePromise.withResponse();
    expect(dataAndResponse.data).toBe(response);
    expect(dataAndResponse.response).toBe(rawResponse);
  });

  test('create: required and optional params', async () => {
    const response = await client.emails.domains.create({ domain: 'x' });
  });

  test('retrieve', async () => {
    const responsePromise = client.emails.domains.retrieve('E1CB97d8-Ddf3-aAae-0Afa-1A3C33cFaADc');
    const rawResponse = await responsePromise.asResponse();
    expect(rawResponse).toBeInstanceOf(Response);
    const response = await responsePromise;
    expect(response).not.toBeInstanceOf(Response);
    const dataAndResponse = await responsePromise.withResponse();
    expect(dataAndResponse.data).toBe(response);
    expect(dataAndResponse.response).toBe(rawResponse);
  });

  test('retrieve: request options instead of params are passed correctly', async () => {
    // ensure the request options are being passed correctly by passing an invalid HTTP method in order to cause an error
    await expect(
      client.emails.domains.retrieve('E1CB97d8-Ddf3-aAae-0Afa-1A3C33cFaADc', {
        path: '/_stainless_unknown_path',
      }),
    ).rejects.toThrow(Browserbase.NotFoundError);
  });

  test('list', async () => {
    const responsePromise = client.emails.domains.list();
    const rawResponse = await responsePromise.asResponse();
    expect(rawResponse).toBeInstanceOf(Response);
    const response = await responsePromise;
    expect(response).not.toBeInstanceOf(Response);
    const dataAndResponse = await responsePromise.withResponse();
    expect(dataAndResponse.data).toBe(response);
    expect(dataAndResponse.response).toBe(rawResponse);
  });

  test('list: request options instead of params are passed correctly', async () => {
    // ensure the request options are being passed correctly by passing an invalid HTTP method in order to cause an error
    await expect(client.emails.domains.list({ path: '/_stainless_unknown_path' })).rejects.toThrow(
      Browserbase.NotFoundError,
    );
  });

  test('list: request options and params are passed correctly', async () => {
    // ensure the request options are being passed correctly by passing an invalid HTTP method in order to cause an error
    await expect(
      client.emails.domains.list({ cursor: 'x', limit: 1 }, { path: '/_stainless_unknown_path' }),
    ).rejects.toThrow(Browserbase.NotFoundError);
  });

  test('delete', async () => {
    const responsePromise = client.emails.domains.delete('E1CB97d8-Ddf3-aAae-0Afa-1A3C33cFaADc');
    const rawResponse = await responsePromise.asResponse();
    expect(rawResponse).toBeInstanceOf(Response);
    const response = await responsePromise;
    expect(response).not.toBeInstanceOf(Response);
    const dataAndResponse = await responsePromise.withResponse();
    expect(dataAndResponse.data).toBe(response);
    expect(dataAndResponse.response).toBe(rawResponse);
  });

  test('delete: request options instead of params are passed correctly', async () => {
    // ensure the request options are being passed correctly by passing an invalid HTTP method in order to cause an error
    await expect(
      client.emails.domains.delete('E1CB97d8-Ddf3-aAae-0Afa-1A3C33cFaADc', {
        path: '/_stainless_unknown_path',
      }),
    ).rejects.toThrow(Browserbase.NotFoundError);
  });

  test('verify', async () => {
    const responsePromise = client.emails.domains.verify('E1CB97d8-Ddf3-aAae-0Afa-1A3C33cFaADc');
    const rawResponse = await responsePromise.asResponse();
    expect(rawResponse).toBeInstanceOf(Response);
    const response = await responsePromise;
    expect(response).not.toBeInstanceOf(Response);
    const dataAndResponse = await responsePromise.withResponse();
    expect(dataAndResponse.data).toBe(response);
    expect(dataAndResponse.response).toBe(rawResponse);
  });

  test('verify: request options instead of params are passed correctly', async () => {
    // ensure the request options are being passed correctly by passing an invalid HTTP method in order to cause an error
    await expect(
      client.emails.domains.verify('E1CB97d8-Ddf3-aAae-0Afa-1A3C33cFaADc', {
        path: '/_stainless_unknown_path',
      }),
    ).rejects.toThrow(Browserbase.NotFoundError);
  });
});
