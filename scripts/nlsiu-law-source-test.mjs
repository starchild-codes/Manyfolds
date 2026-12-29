import assert from 'node:assert/strict'
import {readFile} from 'node:fs/promises'
import {checkLawSource} from './reverify-nlsiu-law.mjs'
const m=JSON.parse(await readFile('data/verified/nlsiu-law-2027.json','utf8')),html=await readFile('scripts/fixtures/nlsiu-law-2026-12-29.html','utf8')
assert.ok(checkLawSource(html,m,m.reviewedOn).hash)
for(const changed of [html.replace('(45%)','(50%)'),html.replace('Eligibility','Eligibility Additional mandatory condition.'),html.replace('no upper age limit','an upper age limit')])assert.throws(()=>checkLawSource(changed,m,m.reviewedOn),/rules changed/)
assert.throws(()=>checkLawSource(html,m,'2027-02-01'),/requires source review/)
console.log('Law-source review passed: changed/added conditions and expired reviews are refused; no application window is inferred.')
