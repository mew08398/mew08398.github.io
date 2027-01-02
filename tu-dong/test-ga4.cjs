'use strict';
const fs=require('node:fs'),assert=require('node:assert/strict'),vm=require('node:vm');
const values=[['/mew-ai/',0,12],['/',0,6],['/cam-nang/',0,6],['/mew-ai/',1,8],['/mew-ai/',2,4],['/di-lai/',0,2],['/unrelated/',0,89]];
const context={
  AnalyticsData:{Properties:{runReport:()=>({rows:values.map(([p,d,n])=>({dimensionValues:[{value:p},{value:'date_range_'+d}],metricValues:[{value:String(n)}]}))})}},
  ContentService:{MimeType:{JSON:'json'},createTextOutput:t=>({setMimeType:()=>JSON.parse(t)})},
  PropertiesService:{getScriptProperties:()=>({getProperty:()=>'example'})},
};
vm.runInNewContext(fs.readFileSync('tu-dong/GA4.gs','utf8'),context);
const post=(key,action)=>context.doPost({postData:{contents:JSON.stringify({key,action})}});
assert.deepEqual(post('example','rank'),{ok:true,order:['ai','dulich','dilai','vanhoa']});
assert.deepEqual(post('example','other'),{ok:false});
assert.deepEqual(post('invalid','rank'),{ok:false});
console.log('Google mock OK');
