import assert from 'node:assert/strict';
import { once } from 'node:events';
import express from 'express';
import { errors } from 'celebrate';
import { after, before, test } from 'node:test';
import { ArticleModel } from '../src/models/article.js';
import articlesRouter from '../src/routes/articleRoutes.js';

const id = '507f1f77bcf86cd799439011';
let server;
let baseUrl;

before(async () => {
  const app = express();
  app.use('/api/articles', articlesRouter);
  app.use(errors());
  app.use((error, req, res, next) => {
    if (res.headersSent) return next(error);
    res.status(error.status || 500).json({ message: error.message });
  });

  server = app.listen(0, '127.0.0.1');
  await once(server, 'listening');
  baseUrl = `http://127.0.0.1:${server.address().port}/api/articles`;
});

after(async () => {
  await new Promise((resolve, reject) => {
    server.close((error) => error ? reject(error) : resolve());
  });
});

test('returns the article matching the requested ID', async (t) => {
  const article = {
    _id: id,
    title: 'Test article',
    article: 'Article text',
    ownerId: { _id: '507f1f77bcf86cd799439012', name: 'Test author', avatarUrl: '' },
    category: { _id: '507f1f77bcf86cd799439013', name: 'Health', slug: 'health' },
  };
  const query = { populate() { return this; }, lean: async () => article };
  const populate = t.mock.method(query, 'populate');
  const findById = t.mock.method(ArticleModel, 'findById', () => query);

  const response = await fetch(`${baseUrl}/${id}`);

  assert.equal(response.status, 200);
  assert.deepEqual(await response.json(), article);
  assert.deepEqual(populate.mock.calls.map(call => call.arguments), [
    ['ownerId', 'name avatarUrl'],
    ['category', 'name slug'],
  ]);
  assert.equal(findById.mock.calls[0].arguments[0], id);
});

test('rejects invalid IDs without querying the model', async (t) => {
  const findById = t.mock.method(ArticleModel, 'findById');

  const response = await fetch(`${baseUrl}/not-an-id`);

  assert.equal(response.status, 400);
  assert.equal(findById.mock.callCount(), 0);
});

test('returns 404 when the article does not exist', async (t) => {
  t.mock.method(ArticleModel, 'findById', () => ({
    populate() { return this; },
    lean: async () => null,
  }));

  const response = await fetch(`${baseUrl}/${id}`);

  assert.equal(response.status, 404);
  assert.deepEqual(await response.json(), { message: 'Article not found' });
});
