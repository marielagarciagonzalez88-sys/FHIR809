/* LabZenvora structural FHIR checks and document Bundle builder. */
(function (root) {
  'use strict';
  function validateResource(resource, expectedType) {
    const errors = [];
    if (!resource || typeof resource !== 'object' || Array.isArray(resource)) return { valid:false, errors:['Resource must be a JSON object.'] };
    if (typeof resource.resourceType !== 'string' || !resource.resourceType) errors.push('resourceType is required.');
    else if (expectedType && resource.resourceType !== expectedType) errors.push('Expected ' + expectedType + ' but received ' + resource.resourceType + '.');
    if (resource.id != null && (typeof resource.id !== 'string' || !/^[A-Za-z0-9.-]{1,64}$/.test(resource.id))) errors.push('Resource id must be 1–64 letters, digits, dots, or hyphens.');
    return { valid: errors.length === 0, errors };
  }
  function validateBundle(bundle) {
    const errors = [];
    if (!bundle || typeof bundle !== 'object' || bundle.resourceType !== 'Bundle') return { valid:false, errors:['FHIR response must be a Bundle resource.'] };
    if (bundle.type != null && typeof bundle.type !== 'string') errors.push('Bundle.type must be a string.');
    if (bundle.entry != null && !Array.isArray(bundle.entry)) errors.push('Bundle.entry must be an array when present.');
    (bundle.entry || []).forEach((entry, i) => {
      if (!entry || typeof entry !== 'object') errors.push('Bundle.entry[' + i + '] must be an object.');
      else if (!entry.resource) errors.push('Bundle.entry[' + i + '] has no resource.');
      else validateResource(entry.resource).errors.forEach(e => errors.push('Bundle.entry[' + i + ']: ' + e));
    });
    return { valid: errors.length === 0, errors };
  }
  function uuid() {
    if (typeof crypto !== 'undefined' && crypto.randomUUID) return crypto.randomUUID();
    if (typeof crypto === 'undefined' || !crypto.getRandomValues) throw new Error('Secure random number generation is unavailable.');
    const b = new Uint8Array(16); crypto.getRandomValues(b); b[6]=(b[6]&15)|64; b[8]=(b[8]&63)|128;
    const h = Array.from(b, x => x.toString(16).padStart(2,'0')).join('');
    return h.slice(0,8)+'-'+h.slice(8,12)+'-'+h.slice(12,16)+'-'+h.slice(16,20)+'-'+h.slice(20);
  }
  function buildIpsBundle(data, makeUuid) {
    const makeId = makeUuid || uuid, entries = [];
    function add(resource) { const copy=JSON.parse(JSON.stringify(resource)); const id=makeId(); copy.id=id; const fullUrl='urn:uuid:'+id; entries.push({fullUrl,resource:copy}); return fullUrl; }
    const patientUrl=add(data.patient);
    const groups=[['Problems','11450-4',data.problems||[]],['Allergies and intolerances','48765-2',data.allergies||[]],['Medications','10160-0',data.medications||[]],['Immunizations','11369-6',data.immunizations||[]],['Results','30954-2',data.results||[]]];
    const sections=groups.map(([title,code,resources]) => {
      const refs=resources.map(add); const section={title,code:{coding:[{system:'http://loinc.org',code,display:title}]}};
      if(refs.length) section.entry=refs.map(reference=>({reference}));
      else section.emptyReason={coding:[{system:'http://terminology.hl7.org/CodeSystem/list-empty-reason',code:'unavailable',display:'Unavailable'}]};
      return section;
    });
    const composition={resourceType:'Composition',status:'final',type:{coding:[{system:'http://loinc.org',code:'60591-5',display:'Patient summary Document'}]},subject:{reference:patientUrl},date:new Date().toISOString(),title:'International Patient Summary',author:[{display:'LabZenvora SMART patient app'}],section:sections};
    const id=makeId(); entries.unshift({fullUrl:'urn:uuid:'+id,resource:{...composition,id}});
    const bundle={resourceType:'Bundle',type:'document',timestamp:new Date().toISOString(),entry:entries};
    const check=validateBundle(bundle); if(!check.valid) throw new Error('Generated document failed structural validation: '+check.errors.join('; '));
    return bundle;
  }
  root.FHIRValidation={validateResource,validateBundle,buildIpsBundle};
  if(typeof module!=='undefined' && module.exports) module.exports=root.FHIRValidation;
})(typeof globalThis!=='undefined'?globalThis:this);
