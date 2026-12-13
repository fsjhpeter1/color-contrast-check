import test from 'node:test'; import assert from 'node:assert/strict';
import {contrastRatio,checkContrast,bestTextOn,parseColor} from '../src/index.js';
test('black on white is 21',()=>assert.equal(contrastRatio('#000','#fff'),21));
test('same color is 1',()=>assert.equal(contrastRatio('#ffffff','#ffffff'),1));
test('mid gray fails AA normal',()=>{const r=checkContrast('#777777','#ffffff');assert.ok(r.ratio>4&&r.ratio<4.5);assert.equal(r.aaNormal,false);assert.equal(r.aaLarge,true);});
test('rgb() parsing',()=>assert.deepEqual(parseColor('rgb(255, 0, 0)'),{r:255,g:0,b:0}));
test('best text color',()=>{assert.equal(bestTextOn('#ffffff'),'#000000');assert.equal(bestTextOn('#000000'),'#ffffff');});
