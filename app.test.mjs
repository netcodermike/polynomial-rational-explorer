import assert from 'node:assert/strict';

import test from 'node:test';
import {parsePolynomial, realRoots, analyzeRelation, formatSolution} from './app.mjs';

const solve=(p,q,op,target=0)=>analyzeRelation(parsePolynomial(p),parsePolynomial(q),op,target);
test('accepts sums of monomials and descending coefficient lists', () => {
  assert.deepEqual(parsePolynomial('2*x^3 - x + 3e-1'),[2,0,-1,.3]);
  assert.deepEqual(parsePolynomial('0, 1, -1'),[1,-1]);
  assert.throws(()=>parsePolynomial('2*3x'));
  assert.throws(()=>parsePolynomial('x^-2'));
});
test('keeps repeated roots and includes isolated solutions', () => {
  assert.deepEqual(realRoots([1,0,-2,0,1]).map(v=>Math.round(v)),[-1,1]);
  assert.equal(formatSolution(solve('x^4-2x^2+1','1','<=').solution),'{−1} ∪ {1}');
  const endpoint=solve('x^2','1','>=');
  assert.equal(endpoint.breakpoints[0].multiplicity,2);
  assert.equal(formatSolution(endpoint.solution),'(−∞, ∞)');
});
test('marks canceled factors as holes and excludes them alongside poles', () => {
  const result=solve('x^3+2x^2-x-2','x^2-4','>=');
  assert.equal(formatSolution(result.solution),'[−1, 1] ∪ (2, ∞)');
  assert.deepEqual(result.breakpoints.map(p=>p.kind),['hole','root','root','pole']);
  assert.ok(Math.abs(result.breakpoints[0].y+.75)<1e-9);
  assert.equal(formatSolution(solve('x','x','=',1).solution),'(−∞, 0) ∪ (0, ∞)');
  assert.equal(formatSolution(solve('x^2-1','x-1','=',2).solution),'∅');
});
test('handles strict signs, negative denominators and invalid denominators', () => {
  assert.equal(formatSolution(solve('1','x','<').solution),'(−∞, 0)');
  assert.equal(formatSolution(solve('x','-1','>',2).solution),'(−∞, −2)');
  assert.throws(()=>solve('x','x-x','='),/denominator/);
});
