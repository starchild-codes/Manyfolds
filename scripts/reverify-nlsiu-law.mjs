import {readFile} from 'node:fs/promises'
import {createHash} from 'node:crypto'
import {pathToFileURL} from 'node:url'
import {loadEnv} from 'vite'
import {Client} from 'pg'

export function lawSource(html){
 const text=html.replace(/<(script|style)\b[^>]*>[\s\S]*?<\/\1>/gi,' ').replace(/<\/?(?:p|div|h[1-6]|li|br|section|ul|ol)\b[^>]*>/gi,' ').replace(/<[^>]*>/g,'').replace(/&nbsp;|&#160;/g,' ').replace(/&amp;/g,'&').replace(/\s+/g,' ').replace(/\s+([.,])/g,'$1').trim()
 const start=text.indexOf('NLSIU accepts students from the Common Law Admission Test (CLAT)'),end=text.indexOf('Admission Notifications',start)
 const eligibilityStart=text.indexOf('Eligibility',end),eligibilityEnd=text.indexOf('Intake and Reservation for AY 2027-28',eligibilityStart)
 if(start<0||end<start||eligibilityStart<end||eligibilityEnd<eligibilityStart)throw Error('Reviewed domestic law sections unavailable')
 return text.slice(start,end).trim()+' | '+text.slice(eligibilityStart,eligibilityEnd).trim()
}
export function checkLawSource(html,m,today){
 if(m.sourceUrl!=='https://www.nls.ac.in/programme/ba-llb-hons/'||m.cycle!=='2027-28'||today<m.reviewedOn||today>m.reviewAfter)throw Error('Law admission manifest requires source review')
 const excerpt=lawSource(html),sectionHash=createHash('sha256').update(excerpt).digest('hex')
 if(sectionHash!==m.sectionHash||!excerpt.includes('General/OBC-NCL/PWD/EWS')||!excerpt.includes('(45%)')||!excerpt.includes('(40%)')||!excerpt.includes('SC/ST')||!excerpt.includes('no upper age limit'))throw Error('Law admission rules changed; no publication')
 return{excerpt,hash:createHash('sha256').update(html).digest('hex')}
}
async function main(){
 const m=JSON.parse(await readFile('data/verified/nlsiu-law-2027.json','utf8')),r=await fetch(m.sourceUrl,{signal:AbortSignal.timeout(25000)})
 if(!r.ok||new URL(r.url).hostname!=='www.nls.ac.in')throw Error('Official law programme source unavailable')
 const evidence=checkLawSource(await r.text(),m,new Date().toLocaleDateString('en-CA',{timeZone:'Asia/Kolkata'}))
 const env={...loadEnv('development',process.cwd(),''),...process.env},db=new Client({connectionString:env.DATABASE_URL,ssl:{rejectUnauthorized:false}})
 await db.connect()
 try{await db.query('begin');await db.query("select pg_advisory_xact_lock(hashtext('manyfolds-law-source-review'))")
  const institution='official-nlsiu-bengaluru',name='B.A., LL.B. (Hons.)',course='course-bachelor-of-arts-and-bachelor-of-laws',entity=institution+':'+name
  const p=(await db.query('select id,verification_status from institution_programmes where institution_id=$1 and programme_name=$2 and course_id=$3 for update',[institution,name,course])).rows[0]
  if(!p||['archived','conflicting'].includes(p.verification_status))throw Error('Programme needs curator review')
  if((await db.query("select 1 from catalogue_claims where entity_id=any($1::text[]) and verification_status in('archived','conflicting') union all select 1 from institution_programme_eligibility where institution_programme_id=$2 and verification_status in('archived','conflicting') limit 1",[[entity,course+':exam-clat','exam-clat'],p.id])).rowCount)throw Error('Archived or conflicting evidence requires curator review')
  const source=(await db.query("select id from institution_programme_sources where institution_programme_id=$1 and source_url=$2 and status not in('archived','conflicting') order by id limit 1",[p.id,m.sourceUrl])).rows[0]
  if(!source)throw Error('Reviewed source identity missing')
  const categories={General_OBC_NCL_PWD_EWS_minimum_percentage:45,SC_ST_minimum_percentage:40},board={qualification:'10+2 or equivalent',appearing_students:'Admission conditional on meeting the regulations and supplying qualification evidence at admission'}
  const eligibility=await db.query(`update institution_programme_eligibility set required_subjects='{}',minimum_percentage=45,exam_id='exam-clat',board_rules=$3,category_specific_rules=$4,age_rules='No upper age limit for this UG programme',official_source=$5,source_id=$6,verification_status='verified',last_verified_at=now() where institution_programme_id=$1 and admission_cycle=$2 returning id`,[p.id,m.cycle,board,categories,m.sourceUrl,source.id])
  if(eligibility.rowCount!==1)throw Error('Eligibility row missing or ambiguous; curator review required')
  await db.query("update institution_programme_sources set status='verified',last_verified_at=now(),source_year=$2 where id=$1",[source.id,m.cycle])
  const exam=(await db.query("select exam_name,verification_status from exams where exam_id='exam-clat' for update")).rows[0]
  if(exam?.exam_name!=='Common Law Admission Test'||['archived','conflicting'].includes(exam.verification_status))throw Error('CLAT identity requires review')
  await db.query("update exams set verification_status='verified',last_reviewed=$1 where exam_id='exam-clat'",[m.reviewedOn])
  if(!(await db.query("insert into exam_course_links(exam_id,course_id,relationship_type,verification_status) values('exam-clat',$1,'admission_route','verified') on conflict(exam_id,course_id,relationship_type) do update set verification_status='verified' where exam_course_links.verification_status not in('archived','conflicting') returning exam_id",[course])).rowCount)throw Error('Archived relationship requires curator review')
  const claims=[['programme:nlsiu-ballb:eligibility','programme',entity,'eligibility',[]],['programme:nlsiu-ballb:eligibility-rules','programme',entity,'eligibility_rules',{required_subjects:[],minimum_percentage:45,board_rules:board,category_specific_rules:categories,age_rules:'No upper age limit',exam_id:'exam-clat'}],['relationship:ballb:clat','course_exam_relationship',course+':exam-clat','admission_route','admission_route'],['exam:nlsiu-clat:name','exam','exam-clat','name',exam.exam_name]]
  for(const[key,type,id,field,value]of claims){const saved=await db.query(`insert into catalogue_claims(claim_key,entity_type,entity_id,field_name,claim_value,source_url,publisher,document_title,checked_at,reviewer,review_method,academic_cycle,expires_at,evidence_locator,evidence_excerpt,source_hash,verification_status) values($1,$2,$3,$4,$5::jsonb,$6,'National Law School of India University','Domestic BA LLB admission criteria 2027-28',now(),'Manyfolds reviewed NLSIU law rules','source_audit',$7,$8,$9,$10,$11,'verified') on conflict(claim_key) do update set claim_value=excluded.claim_value,checked_at=now(),reviewer=excluded.reviewer,academic_cycle=excluded.academic_cycle,expires_at=excluded.expires_at,evidence_locator=excluded.evidence_locator,evidence_excerpt=excluded.evidence_excerpt,source_hash=excluded.source_hash,verification_status='verified',updated_at=now() where catalogue_claims.source_url=excluded.source_url and catalogue_claims.entity_id=excluded.entity_id and catalogue_claims.verification_status not in('archived','conflicting') returning claim_key`,[key,type,id,field,JSON.stringify(value),m.sourceUrl,m.cycle,m.reviewAfter,m.scope,evidence.excerpt,evidence.hash]);if(saved.rowCount!==1)throw Error('Claim identity changed; no publication')}
  await db.query('update institution_programmes set data_sufficient=true,last_verified_at=now() where id=$1',[p.id])
  const apply=process.argv.includes('--apply');await db.query(apply?'commit':'rollback');console.log(JSON.stringify({applied:apply,claims:claims.length,source:m.sourceUrl,scope:m.scope}))
 }catch(e){await db.query('rollback');throw e}finally{await db.end()}
}
if(process.argv[1]&&import.meta.url===pathToFileURL(process.argv[1]).href)await main()
