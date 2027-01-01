import assert from 'node:assert/strict';
import { once } from 'node:events';
import { test } from 'node:test';
import express from 'express';
import cookieParser from 'cookie-parser';
import { errors } from 'celebrate';
import { v2 as cloudinary } from 'cloudinary';
import { ArticleModel } from '../src/models/article.js';
import { CategoryModel } from '../src/models/category.js';
import { SessionModel } from '../src/models/session.js';
import { UserModel } from '../src/models/user.js';
import articlesRouter from '../src/routes/articleRoutes.js';
import { errorHandler } from '../src/middleware/errorHandler.js';

const categoryId = '507f1f77bcf86cd799439011';
const ownerId = '507f1f77bcf86cd799439012';
const sessionId = '507f1f77bcf86cd799439013';
const articleId = '507f1f77bcf86cd799439014';
const cover = Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAwMCAO+a39sAAAAASUVORK5CYII=', 'base64');
const coverUrl = 'https://res.cloudinary.com/test/image/upload/cover.png';
const fields = {
  title: 'Test title',
  article: 'A valid article body.',
  category: categoryId,
};

async function setup(t) {
  t.mock.method(SessionModel, 'findOne', async () => ({
    userId: ownerId,
    accessTokenValidUntil: new Date(Date.now() + 60000),
  }));
  t.mock.method(UserModel, 'findById', async () => ({ _id: ownerId }));

  const app = express();
  app.use(cookieParser());
  app.use('/api/articles', articlesRouter);
  app.use(errors());
  app.use(errorHandler);
  const server = app.listen(0, '127.0.0.1');
  t.after(() => new Promise((resolve, reject) => {
    server.close(error => error ? reject(error) : resolve());
  }));
  await once(server, 'listening');
  const url = `http://127.0.0.1:${server.address().port}/api/articles`;

  return ({ category = categoryId, includeCover = true } = {}) => {
    const body = new FormData();
    for (const [key, value] of Object.entries({ ...fields, category })) {
      body.append(key, value);
    }
    if (includeCover) {
      body.append('img', new Blob([cover], { type: 'image/png' }), 'cover.png');
    }
    return fetch(url, {
      method: 'POST',
      headers: { cookie: `sessionId=${sessionId}; accessToken=test` },
      body,
    });
  };
}

function mockSideEffects(t) {
  const upload = t.mock.method(cloudinary.uploader, 'upload_stream', () => {
    assert.fail('Cloudinary upload must not be called');
  });
  const create = t.mock.method(ArticleModel, 'create', async () => {
    assert.fail('ArticleModel.create must not be called');
  });
  return { upload, create };
}

test('returns 404 for a nonexistent category without uploading or creating', async (t) => {
  const post = await setup(t);
  const exists = t.mock.method(CategoryModel, 'exists', async () => null);
  const { upload, create } = mockSideEffects(t);

  const response = await post();

  assert.equal(response.status, 404);
  assert.deepEqual(await response.json(), { message: 'Category not found' });
  assert.deepEqual(exists.mock.calls.map(call => call.arguments), [[{ _id: categoryId }]]);
  assert.equal(upload.mock.callCount(), 0);
  assert.equal(create.mock.callCount(), 0);
});

test('creates an article after verifying that its category exists', async (t) => {
  const post = await setup(t);
  const steps = [];
  const exists = t.mock.method(CategoryModel, 'exists', async (filter) => {
    steps.push('exists');
    assert.deepEqual(filter, { _id: categoryId });
    return { _id: categoryId };
  });
  const upload = t.mock.method(cloudinary.uploader, 'upload_stream', (options, callback) => {
    assert.equal(options.folder, 'codebugs/articleCovers');
    return {
      end(buffer) {
        steps.push('upload');
        assert.deepEqual(buffer, cover);
        callback(null, { secure_url: coverUrl });
      },
    };
  });
  const expected = { ...fields, img: coverUrl, ownerId };
  const created = { _id: articleId, ...expected };
  const create = t.mock.method(ArticleModel, 'create', async (data) => {
    steps.push('create');
    assert.deepEqual(data, expected);
    return created;
  });

  const response = await post();

  assert.equal(response.status, 201);
  assert.deepEqual(await response.json(), created);
  assert.deepEqual(steps, ['exists', 'upload', 'create']);
  assert.equal(exists.mock.callCount(), 1);
  assert.equal(upload.mock.callCount(), 1);
  assert.equal(create.mock.callCount(), 1);
});

test('keeps rejecting malformed category IDs before any category lookup', async (t) => {
  const post = await setup(t);
  const exists = t.mock.method(CategoryModel, 'exists', async () => {
    assert.fail('Category lookup must not be called');
  });
  const { upload, create } = mockSideEffects(t);

  const response = await post({ category: 'invalid-id' });

  assert.equal(response.status, 400);
  assert.equal(exists.mock.callCount(), 0);
  assert.equal(upload.mock.callCount(), 0);
  assert.equal(create.mock.callCount(), 0);
});

test('keeps rejecting missing covers before any category lookup', async (t) => {
  const post = await setup(t);
  const exists = t.mock.method(CategoryModel, 'exists', async () => {
    assert.fail('Category lookup must not be called');
  });
  const { upload, create } = mockSideEffects(t);

  const response = await post({ includeCover: false });

  assert.equal(response.status, 400);
  assert.deepEqual(await response.json(), { message: 'No file' });
  assert.equal(exists.mock.callCount(), 0);
  assert.equal(upload.mock.callCount(), 0);
  assert.equal(create.mock.callCount(), 0);
});
