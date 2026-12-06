import test from 'node:test';
import assert from 'node:assert/strict';
import {motionPreference,shouldReduceMotion} from './accessibility-data.js';
test('invalid or absent persisted values follow system settings',()=>{for(const v of [null,undefined,'full','unexpected'])assert.equal(motionPreference(v),'system')});
test('manual reduce and system reduce cannot override each other',()=>{assert.equal(shouldReduceMotion('system',false),false);assert.equal(shouldReduceMotion('system',true),true);assert.equal(shouldReduceMotion('reduce',false),true);assert.equal(shouldReduceMotion('reduce',true),true)});
