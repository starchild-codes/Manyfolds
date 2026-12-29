import { demoProfiles, demoDirections, sampleRoadmap } from './publicDemoData.ts'
import type { DemoState } from './publicDemoState.ts'

const escape = (value: string) => value.replace(/[&<>"']/g, char => ({ '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;' })[char]!)

export function demoSummaryDocument(state: DemoState): string {
  if (!state.reviewed || !state.approved) throw new Error('Complete the sample review before downloading this plan.')
  const directions = demoDirections(state.profile)
  const direction = directions.find(item => item.name === state.selected) || directions[0]
  const name = demoProfiles[state.persona].name
  const subjects = Object.entries(state.profile.subjects).filter(([, value]) => ['love','like'].includes(value)).map(([subject]) => subject)
  return `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Manyfolds — fictional sample plan</title><style>
  *{box-sizing:border-box}body{margin:0;background:#f6f7f0;color:#173b36;font:15px/1.7 system-ui,sans-serif}main{max-width:840px;margin:40px auto;background:white;padding:48px;border:1px solid #d4ded5;border-radius:20px}header{border-bottom:1px solid #d4ded5;padding-bottom:24px}.brand{font-size:24px;letter-spacing:-1px}.eyebrow{font-size:11px;text-transform:uppercase;letter-spacing:.12em;color:#57715c}h1,h2{font-family:Georgia,serif;line-height:1.2;font-weight:400}h1{font-size:38px}h2{font-size:25px}h3{font-size:16px;margin-bottom:8px}.note{padding:14px 18px;border-radius:10px;background:#edf3e8}article{padding:15px 0;border-bottom:1px solid #e0e6dc}small{color:#57715c}li{padding:5px 0}.done{text-decoration:line-through;color:#6c806e}footer{margin-top:30px;font-size:12px;color:#57715c}button{font:inherit;background:#173b36;color:white;border:0;border-radius:25px;padding:11px 20px;cursor:pointer}@media(max-width:600px){main{margin:0;padding:26px;border-radius:0}h1{font-size:30px}}@media print{body{background:white}main{border:0;margin:0;padding:0;max-width:none}button{display:none}article{break-inside:avoid}@page{margin:18mm}}
  </style></head><body><main><header><div class="brand">manyfolds</div><p class="eyebrow">Public demonstration · Fictional student</p><h1>${escape(name)}’s next steps</h1><p>${escape(direction.name)}</p><p class="note">Illustrative roadmap, reviewed inside the public demo. This is not live AI output, an admission prediction or a verified eligibility assessment.</p></header>
  <section><h2>The starting point</h2><p>Class 12 · Interests: ${escape(subjects.join(', ') || 'Open for discussion')}</p><p>Skills: ${escape(Object.keys(state.profile.skills).join(', '))}</p></section>
  <section><h2>A direction to explore</h2><p>${escape(direction.why.join(' · '))}</p></section>
  <section><h2>The sample roadmap</h2>${sampleRoadmap(direction.name).map((stage,index)=>`<article><small>0${index+1} · ${escape(stage.timing)}</small><h3>${escape(stage.title)}</h3><p>${escape(stage.action)}</p><p><b>Leave with:</b> ${escape(stage.output)}</p></article>`).join('')}</section>
  <section><h2>Agreed next steps</h2><p>${state.tasks.filter(task=>task.done).length} of ${state.tasks.length} completed in the demonstration.</p><ul>${state.tasks.map(task=>`<li${task.done?' class="done"':''}>${task.done?'Completed: ':'To do: '}${escape(task.title)}</li>`).join('')}</ul></section>
  <footer>Created from fictional records at www.manyfolds.in/demo. Real school guidance uses private records, staff review and approval. Current official requirements must be checked for actual applications.</footer></main></body></html>`
}
