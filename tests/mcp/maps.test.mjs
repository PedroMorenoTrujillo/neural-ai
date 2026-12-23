import test from 'node:test';
import { connect, assertMaps } from './helpers.mjs';

test('Maps 1.0.0 catalogues keep web, core and Angular contracts separate', async () => {
  const { client } = await connect();
  try {
    await assertMaps(client);
  } finally {
    await client.close();
  }
});
