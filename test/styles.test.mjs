import test from 'node:test';
import assert from 'node:assert/strict';
import {signInClass,signInLabelFor} from '../dist/index.js';
test('logo-only takes precedence over full width',()=>{assert.equal(signInClass({variant:'icon',dark:true,fullWidth:true}),'mypassport-signin mypassport-signin--dark mypassport-signin--icon');});

test("language tags select translated labels and unknown languages fall back to English",()=>{assert.equal(signInLabelFor("de-DE"),signInLabelFor("de"));assert.equal(signInLabelFor("no-NO"),signInLabelFor("nb"));assert.equal(signInLabelFor("zz"),signInLabelFor("en"));assert.notEqual(signInLabelFor("en"),signInLabelFor("pl"));});
