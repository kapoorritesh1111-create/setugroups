import {test} from 'node:test';
import assert from 'node:assert/strict';
import {selectLocale} from '../lib/select-locale.mjs';
const current={locales:['en','hi','ka','ru'],defaultLocale:'en'};
const choose=(options) => selectLocale({...current,...options});
test('Georgia and Russia use their own languages on first visit', () => {
 assert.equal(choose({country:'GE',accepted:'en-US,ru;q=0.7'}),'ka');
 assert.equal(choose({country:'ru',accepted:'en'}),'ru');
});
test('chosen locale wins over IP country and browser language', () => {
 assert.equal(choose({preference:'ru',country:'GE',accepted:'ka'}),'ru');
 assert.equal(choose({preference:'en',country:'RU',accepted:'ru'}),'en');
 assert.equal(choose({preference:'xx',country:'GE'}),'ka');
});
test('other countries or absent IP fall back to supported browser preference then English', () => {
 assert.equal(choose({country:'US',accepted:'de,ru-RU;q=0.8,ka-GE;q=0.5'}),'ru');
 assert.equal(choose({accepted:'ka-GE,ru;q=0.4'}),'ka');
 assert.equal(choose({accepted:'es,hi;q=0.0,ru;q=garbage'}),'en');
});
