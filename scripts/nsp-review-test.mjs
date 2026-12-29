import assert from 'node:assert/strict'
import {readFile}from'node:fs/promises'
import {reviewNspListings}from'../server/catalogue/nspReview.mjs'
const m=JSON.parse(await readFile('data/verified/nsp-listings-2026.json','utf8'))
const cards=m.listings.map(item=>({...item,cardHash:item.hash,applicationState:'open',applicationMode:'general'}))
assert.equal(reviewNspListings(m,cards,m.reviewedOn).length,10)
for(const change of [{deadline:'2027-02-28'},{cardHash:'changed'},{applicationState:'closed'},{applicationMode:'renewal'}]){
 const modified=structuredClone(cards);Object.assign(modified[0],change)
 assert.throws(()=>reviewNspListings(m,modified,m.reviewedOn),/Source changed or expired/)
}
assert.throws(()=>reviewNspListings(m,[...cards,cards[0]],m.reviewedOn),/Source changed or expired/)
assert.throws(()=>reviewNspListings(m,cards,new Date(Date.parse(m.reviewAfter)+86400000).toISOString().slice(0,10)),/fresh source review/)
assert.throws(()=>reviewNspListings({...m,source:'https://example.com'},cards,m.reviewedOn),/fresh source review/)
const bad=structuredClone(m);bad.listings[0].deadline='2026-02-31';const matching=structuredClone(cards);matching[0].deadline='2026-02-31'
assert.throws(()=>reviewNspListings(bad,matching,m.reviewedOn),/Source changed or expired/)
console.log('Reviewed NSP publication checks passed: exact cards, explicit dates, general application scope, duplicate/expiry/redirect guards.')
