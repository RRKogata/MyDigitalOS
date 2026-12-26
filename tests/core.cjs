// Standalone Node.js validation for the app's data and safety logic.
const assert=require('node:assert/strict');
const fs=require('node:fs');
const vm=require('node:vm');
const path=require('node:path');
const source=fs.readFileSync(path.join(__dirname,'../js/app.js'),'utf8');
const html=fs.readFileSync(path.join(__dirname,'../index.html'),'utf8');
const ids=[...html.matchAll(/\bid="([^"]+)"/g)].map(x=>x[1]);
assert.equal(new Set(ids).size,ids.length,'Duplicate HTML IDs');
for(const m of source.matchAll(/\$\('([^']+)'\)/g))assert(ids.includes(m[1]),'Missing HTML ID: '+m[1]);
// Extract the initialization/validation functions without booting the DOM.
const cut=source.indexOf('  let storageAvailable=true;');
assert(cut>0);
const sandbox={URL,Date,Math,console};
vm.createContext(sandbox);
vm.runInContext(source.slice(0,cut)+' globalThis.core={initial,isURL,sanitizeBackup};\n})();',sandbox);
const {initial,isURL,sanitizeBackup}=sandbox.core;
const data=initial();
assert.equal(data.apps.length,6);assert.equal(data.history.length,0);assert(data.apps.every(a=>a.url===''));
assert.equal(sanitizeBackup(data).apps.length,6);
for(const url of ['https://example.com','http://localhost:8000',''])assert(isURL(url),url);
for(const url of ['javascript:alert(1)','data:text/html,test','file:///tmp/a','https://','https://user:pass@example.com'])assert(!isURL(url),url);
const copy=structuredClone(data);copy.apps[0].url='javascript:alert(1)';assert.throws(()=>sanitizeBackup(copy));
copy.apps[0].url='https://example.com';copy.apps[0].name='<script>alert(1)</script>';assert.equal(sanitizeBackup(copy).apps[0].name,'<script>alert(1)</script>');
copy.apps.push({...copy.apps[0]});assert.throws(()=>sanitizeBackup(copy));
assert.throws(()=>sanitizeBackup({version:1}));
assert.throws(()=>sanitizeBackup({...data,theme:'invalid'}));
assert.throws(()=>sanitizeBackup({...data,history:[{appId:'test',name:'Test',icon:'web',at:Infinity}]}));
console.log('PASS: HTML IDs, all JS element references, default data, URL validation, duplicate and malformed backup rejection, and settings validation.');
