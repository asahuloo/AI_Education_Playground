import test from 'node:test';
import assert from 'node:assert/strict';
import { carParts, getPart, partLink } from './parts.ts';

test('every car hotspot and related lesson resolves to a distinct bilingual page', () => {
  const ids = new Set(carParts.map((part) => part.id));
  assert.equal(ids.size, carParts.length);
  for (const part of carParts) {
    const id = partLink(part.id).split('/').at(-1);
    assert.equal(getPart(id), part);
    for (const related of part.related)
      assert.ok(getPart(related), `${part.id}: missing ${related}`);
    for (const language of ['en', 'zh-TW'] as const) {
      assert.ok(
        part.name[language] &&
          part.introduction[language] &&
          part.question[language],
      );
      assert.ok(
        part.options[part.answer]?.[language],
        `${part.id}: invalid correct answer`,
      );
    }
  }
  assert.equal(getPart('missing-part'), undefined);
});
