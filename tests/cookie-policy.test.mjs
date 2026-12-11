import { test } from 'node:test';
import assert from 'node:assert/strict';
import { cookieCopy, NOTICE_KEY, noticeExpiry, noticeSeen } from '../lib/cookie-policy.mjs';
test('notice acknowledgment expires after 180 days; invalid timestamps do not suppress it',()=>{
 const now=Date.UTC(2026,11,12);
 assert.equal(noticeExpiry(now)-now,180*86_400_000);
 assert.equal(noticeSeen(String(noticeExpiry(now)),now),true);
 for(const value of [null,undefined,'Infinity','bad',now,noticeExpiry(now)+1]) assert.equal(noticeSeen(value,now),false);
});
test('every site language documents actual browser storage',()=>{
 assert.deepEqual(Object.keys(cookieCopy).sort(),['en','hi','ka','ru']);
 for(const copy of Object.values(cookieCopy)){
  assert.deepEqual(copy.items.map(([key])=>key),['setu-language','theme',NOTICE_KEY]);
  assert.ok(copy.providers && copy.choices && copy.reset);
 }
});
