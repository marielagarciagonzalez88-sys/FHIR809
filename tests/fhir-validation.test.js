'use strict';
const test=require('node:test');
const assert=require('node:assert/strict');
const {validateResource,validateBundle,buildIpsBundle}=require('../fhir-validation.js');
test('accepts valid Patient',()=>assert.equal(validateResource({resourceType:'Patient',id:'p-1'},'Patient').valid,true));
test('rejects missing or unexpected resourceType',()=>{assert.equal(validateResource({id:'p1'}).valid,false);assert.equal(validateResource({resourceType:'Observation'},'Patient').valid,false);});
test('rejects malformed resource id',()=>assert.equal(validateResource({resourceType:'Patient',id:'bad id'}).valid,false));
test('accepts empty search Bundle',()=>assert.equal(validateBundle({resourceType:'Bundle',type:'searchset',entry:[]}).valid,true));
test('rejects malformed Bundle entries',()=>assert.equal(validateBundle({resourceType:'Bundle',entry:[{}, {resource:{id:'x'}}]}).valid,false));
test('builds document Bundle with UUID references and does not mutate source resources',()=>{
 let n=0; const next=()=> '00000000-0000-4000-8000-'+String(++n).padStart(12,'0');
 const patient={resourceType:'Patient',id:'sandbox-patient'}; const obs={resourceType:'Observation',id:'obs-1',status:'final'};
 const bundle=buildIpsBundle({patient,results:[obs]},next);
 assert.equal(bundle.type,'document'); assert.equal(bundle.entry[0].resource.resourceType,'Composition');
 assert.equal(bundle.entry[0].resource.subject.reference,bundle.entry[1].fullUrl);
 assert.equal(bundle.entry[0].resource.section[4].entry[0].reference,bundle.entry[2].fullUrl);
 assert.equal(validateBundle(bundle).valid,true); assert.equal(patient.id,'sandbox-patient'); assert.equal(obs.id,'obs-1');
 assert.ok(bundle.entry.every(e=>/^urn:uuid:[0-9a-f-]{36}$/.test(e.fullUrl)));
});
