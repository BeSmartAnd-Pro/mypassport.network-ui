import test from 'node:test';
import assert from 'node:assert/strict';
import {JSDOM} from 'jsdom';
import {mountAddressEditor} from '../dist/index.js';

test('embedded editor accepts only its own frame and issuer, and tears down listeners',()=>{
 const dom=new JSDOM('<div id="editor"></div>',{url:'https://shop.example'});
 globalThis.window=dom.window;globalThis.document=dom.window.document;
 try {
  const saved=[];
  const handle=mountAddressEditor(document.getElementById('editor'),{issuer:'https://passport.example',url:'https://passport.example/widget/'+'a'.repeat(64),title:'Address editor',onSaved:value=>saved.push(value)});
  const frame=document.querySelector('iframe');
  assert.ok(frame.getAttribute('sandbox').includes('allow-storage-access-by-user-activation'));
  assert.equal(frame.referrerPolicy,'no-referrer');
  const data={type:'mypassport.address.saved',addressId:'12345678-1234-4123-8123-123456789012',version:2};
  const send=(origin,source,payload=data)=>window.dispatchEvent(new window.MessageEvent('message',{origin,source,data:payload}));
  send('https://evil.example',frame.contentWindow);
  send('https://passport.example',window);
  send('https://passport.example',frame.contentWindow,{...data,version:0});
  assert.equal(saved.length,0);
  send('https://passport.example',frame.contentWindow,{type:'mypassport.widget.resize',height:680});
  assert.equal(frame.style.height,'680px');
  send('https://passport.example',frame.contentWindow);
  send('https://passport.example',frame.contentWindow);
  assert.deepEqual(saved,[{addressId:data.addressId,version:2}]);
  const child=frame.contentWindow;
  handle.destroy();
  assert.equal(document.querySelector('iframe'),null);
  send('https://passport.example',child);
  assert.equal(saved.length,1);
 } finally {dom.window.close();delete globalThis.window;delete globalThis.document;}
});
test('embedded editor refuses other origins and non-widget paths',()=>{
 const container={};
 for(const url of ['https://evil.example/widget/'+'a'.repeat(64),'https://passport.example/zaloguj']){
  assert.throws(()=>mountAddressEditor(container,{issuer:'https://passport.example',url,title:'Editor',onSaved:()=>{}}));
 }
});
