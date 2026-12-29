import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'
import { demoProfiles, initialDemoProfile, demoDirections, sampleRoadmap, initialDemoTasks, demoSubjectChoices } from '../src/publicDemoData.ts'
import { createDemoState, demoReducer, validDemoStep } from '../src/publicDemoState.ts'
import { demoSummaryDocument } from '../src/publicDemoSummary.ts'

assert.equal(initialDemoProfile(null), 'psychology')
assert.equal(initialDemoProfile('__proto__'), 'psychology')
assert.equal(initialDemoProfile('environment'), 'environment')
const leaders = []
for (const [id, persona] of Object.entries(demoProfiles)) {
  const input = structuredClone(persona.profile)
  const snapshot = JSON.stringify(input)
  const directions = demoDirections(input)
  assert.equal(directions.length, 3, `${id}: three directions should be available`)
  assert.equal(new Set(directions.map(item => item.name)).size, 3)
  assert.equal(JSON.stringify(input), snapshot, 'exploration must not mutate the fictional profile')
  for (const item of directions) {
    assert.ok(item.why.length, `${id}: explain each direction`)
    const stages = sampleRoadmap(item.name)
    assert.equal(stages.length, 4)
    assert.ok(stages.every(stage => stage.title && stage.action && stage.output))
  }
  leaders.push(directions[0].name)
}
assert.equal(new Set(leaders).size, 3, 'distinct fictional profiles should lead to distinct directions')
const changed = structuredClone(demoProfiles.psychology.profile)
changed.subjects = { Mathematics: 'love', Physics: 'love' }
assert.notDeepEqual(demoDirections(changed), demoDirections(demoProfiles.psychology.profile), 'editing interests must affect exploration')
const tasks = initialDemoTasks()
tasks[0].done = true
assert.equal(initialDemoTasks()[0].done, false, 'reset must create a fresh checklist')
for(const item of Object.values(demoProfiles))for(const subject of Object.keys(item.profile.subjects))assert.ok(demoSubjectChoices.includes(subject),'Every preset subject must be visible and editable')
let state=createDemoState('psychology')
assert.equal(demoReducer(state,{type:'approve'}).approved,false,'Approval requires deliberate review')
assert.throws(()=>demoSummaryDocument(state),/review before downloading/)
state=demoReducer(demoReducer(state,{type:'review',checked:true}),{type:'approve'})
state=demoReducer(state,{type:'task',id:state.tasks[0].id})
state=demoReducer(state,{type:'add_task',id:'custom',title:'<img src=x onerror=alert(1)> & a reflection'})
const document=demoSummaryDocument(state)
assert.match(document,/Fictional student/);assert.match(document,/not live AI output/)
assert.match(document,/&lt;img src=x onerror=alert\(1\)&gt; &amp; a reflection/)
assert.doesNotMatch(document,/<img|<script|onclick=/i,'User-entered steps must be escaped in downloaded HTML')
assert.ok(document.includes(demoDirections(state.profile)[0].name.replaceAll('&','&amp;')))
const alternative=demoDirections(state.profile)[1].name
state=demoReducer(state,{type:'direction',name:alternative})
assert.equal(state.approved,false);assert.equal(state.reviewed,false)
assert.equal(state.tasks.length,3);assert.ok(state.tasks.every(task=>!task.done),'A new direction must not retain the old plan’s completed tasks')
state=demoReducer(demoReducer(state,{type:'review',checked:true}),{type:'approve'})
state=demoReducer(state,{type:'subject',subject:'Mathematics'})
assert.equal(state.approved,false);assert.equal(state.selected,'')
assert.throws(()=>demoSummaryDocument(state),/review before downloading/,'Changed inputs must revoke download approval')
assert.equal(demoProfiles.psychology.profile.subjects.Mathematics,undefined,'Demo edits must never change presets')
state=demoReducer(state,{type:'profile',id:'environment'})
assert.equal(state.persona,'environment');assert.equal(state.step,0)
for(let index=0;index<12;index++)state=demoReducer(state,{type:'add_task',id:`task-${index}`,title:`Next step ${index}`})
assert.equal(state.tasks.length,10,'Demo checklist is bounded')
assert.equal(demoReducer(state,{type:'add_task',id:'too-long',title:'a'.repeat(121)}),state)
for(const index of [-1,99,NaN,Infinity,1.2])assert.equal(validDemoStep(index),0)
for(let index=0;index<4;index++)assert.equal(demoReducer(state,{type:'step',index}).step,index)

// Public walkthroughs must remain independent of accounts, private records and AI spending.
for (const path of ['src/PublicDemo.tsx', 'src/publicDemoData.ts', 'src/publicDemoState.ts', 'src/publicDemoSummary.ts']) {
  const source = await readFile(path, 'utf8')
  assert.doesNotMatch(source, /fetch\s*\(|supabase|localStorage|sessionStorage|openrouter|aiRoadmapApi/i, path)
  assert.doesNotMatch(source, /\uFFFD|\u00c3\u00a2|\u00e2\u0086/, 'no corrupted text encoding')
}
const demo = await readFile('src/PublicDemo.tsx', 'utf8')
assert.match(demo, /not a live AI-generated result/)
assert.match(demo, /Fictional records/)
console.log('Public demo passed: explained results, editable presets, four-step navigation, approval invalidation, fresh checklists, safe sample downloads and no private data or provider calls.')
