// Run: node --test gold-loan-emi-calculator/emi.test.mjs
import test from 'node:test';
import assert from 'node:assert/strict';
import { emiAmount, schedule, rbiMaxLtv } from './emi.js';

const near = (a, b) => assert.ok(Math.abs(a - b) < 0.5, `${a} != ${b}`);

test('EMI on reducing balance', () => {
    near(emiAmount(100000, 0.01, 12), 8884.88);
    near(emiAmount(120000, 0, 12), 10000);
    const s = schedule({ principal: 100000, monthlyRate: 0.01, months: 12, mode: 'emi' });
    near(s.total, 106618.55);
    near(s.rows.at(-1).balance, 0);
});

test('interest every month, principal at the end', () => {
    const s = schedule({ principal: 100000, monthlyRate: 0.015, months: 10, mode: 'interest' });
    near(s.first, 1500);
    near(s.last, 101500);
    near(s.totalInterest, 15000);
});

test('all at the end, simple and compounded yearly', () => {
    const base = { principal: 100000, monthlyRate: 0.02, months: 18, mode: 'bullet' };
    near(schedule(base).total, 136000);
    near(schedule({ ...base, compound: true }).total, 124000 * 1.12);
    near(schedule(base).first, 0);
});

test('RBI loan-to-value bands', () => {
    assert.equal(rbiMaxLtv(250000), 85);
    assert.equal(rbiMaxLtv(250001), 80);
    assert.equal(rbiMaxLtv(500001), 75);
});
