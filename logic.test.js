import {test} from 'node:test';
import assert from 'node:assert/strict';
import {items} from './src/data.js';
import {selectExpenses, sumExpenses, isOver} from './src/logic.js';
for (const [category, count, total, over] of [
  ['Të gjitha', 5, 60, true], ['Ushqim', 2, 25, true],
  ['Transport', 2, 15, false], ['Studime', 1, 20, false], ['Argëtim', 0, 0, false]
]) {
  test(category, () => {
    const shown = selectExpenses(items, category);
    assert.equal(shown.length, count);
    assert.equal(sumExpenses(shown), total);
    assert.equal(isOver(sumExpenses(shown), 20), over);
  });
}
