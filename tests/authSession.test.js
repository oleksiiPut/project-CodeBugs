import assert from 'node:assert/strict';
import { test } from 'node:test';
import express from 'express';
import cookieParser from 'cookie-parser';
import authRouter from '../src/routes/authRoutes.js';
import { authenticate } from '../src/middleware/authenticate.js';
import { SessionModel } from '../src/models/session.js';
import { UserModel } from '../src/models/user.js';

const id = '123456789012345678901234';

async function setup(t) {
  const app = express();
  app.use(cookieParser());
  app.use('/api/auth', authRouter);
  app.use((err, req, res, next) => {
    res.sendStatus(err.status || 500);
  });
  const server = app.listen(0, '127.0.0.1');
  t.after(() => server.close());
  await new Promise(resolve => server.once('listening', resolve));
  const base = `http://127.0.0.1:${server.address().port}/api/auth`;
  return (route, cookie) =>
    fetch(`${base}/${route}`, { method: 'POST', headers: { cookie } });
}

test('Некоректний sessionId повертає 401 до звернення в БД', async t => {
  const post = await setup(t);
  for (const route of ['logout', 'refresh']) {
    const res = await post(route, 'sessionId=bad; accessToken=a; refreshToken=r');
    assert.equal(res.status, 401);
  }
});

test('Вихід вимагає авторизації та очищає три cookies', async t => {
  const post = await setup(t);
  t.mock.method(SessionModel, 'findOne', async () => ({
    userId: id,
    accessTokenValidUntil: new Date(Date.now() + 60000),
  }));
  t.mock.method(UserModel, 'findById', async () => ({ _id: id }));
  const remove = t.mock.method(SessionModel, 'deleteOne', async () => ({}));
  const cookie = `sessionId=${id}`;
  assert.equal((await post('logout', cookie)).status, 401);
  assert.equal(remove.mock.callCount(), 0);
  const res = await post('logout', cookie + '; accessToken=a');
  assert.equal(res.status, 204);
  assert.deepEqual(remove.mock.calls[0].arguments[0], { _id: id, userId: id });
  assert.equal(res.headers.getSetCookie().length, 3);
});

test('Оновлення без accessToken змінює сесію один раз', async t => {
  const post = await setup(t);
  let used = false;
  t.mock.method(SessionModel, 'findOneAndDelete', async filter => {
    assert.deepEqual(filter, { _id: id, refreshToken: 'r' });
    if (used) return null;
    used = true;
    return { userId: id, refreshTokenValidUntil: new Date(Date.now() + 60000) };
  });
  const create = t.mock.method(SessionModel, 'create', async data => ({
    ...data,
    _id: 'new',
  }));
  const cookie = `sessionId=${id}; refreshToken=r`;
  const res = await post('refresh', cookie);
  assert.equal(res.status, 200);
  const cookies = res.headers.getSetCookie();
  assert.equal(cookies.length, 3);
  assert.ok(cookies.some(value => value.startsWith('sessionId=new;')));
  for (const value of cookies) {
    assert.match(value, /HttpOnly; Secure; SameSite=None/);
  }
  assert.equal((await post('refresh', cookie)).status, 401);
  assert.equal(create.mock.callCount(), 1);
});

test('Прострочена сесія не оновлюється', async t => {
  const post = await setup(t);
  t.mock.method(SessionModel, 'findOneAndDelete', async () => ({
    refreshTokenValidUntil: new Date(0),
  }));
  const res = await post('refresh', `sessionId=${id}; refreshToken=r`);
  assert.equal(res.status, 401);
  assert.equal(res.headers.getSetCookie().length, 3);
});

test('Некоректний тип accessToken повертає 401 без запиту в БД', async t => {
  const lookup = t.mock.method(SessionModel, 'findOne', async () => {
    assert.fail('Не повинно бути запиту в БД');
  });
  for (const accessToken of [123, {}, [], '', undefined]) {
    const req = { cookies: { sessionId: id, accessToken } };
    await assert.rejects(authenticate(req, {}, () => {
      assert.fail('Авторизація не повинна пройти');
    }), { status: 401 });
  }
  assert.equal(lookup.mock.callCount(), 0);
});
