import test from 'node:test';
import { connect, assertMaps } from './helpers.mjs';

test('Maps catalogues keep Core, Web, Angular, React and Vue runtime and type contracts separate', async () => {
  const { client } = await connect();
  try {
    await assertMaps(client);
  } finally {
    await client.close();
  }
});
