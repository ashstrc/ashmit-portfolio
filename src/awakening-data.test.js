import test from 'node:test';
import assert from 'node:assert/strict';
import {shouldShowIntro,readIntro,rememberIntro,INTRO_KEY,INTRO_DURATION,INTRO_EXIT} from './awakening-data.js';
test('intro runs only for first homepage visit and respects reduced motion',()=>{assert.ok(shouldShowIntro());assert.ok(!shouldShowIntro({seen:true}));assert.ok(!shouldShowIntro({path:'/resume'}));assert.ok(!shouldShowIntro({reduced:true}));assert.ok(!shouldShowIntro({storageAvailable:false}));});
test('completion persists; blocked storage bypasses safely',()=>{const values=new Map(),storage={getItem:key=>values.get(key),setItem:(key,value)=>values.set(key,value)};assert.ok(readIntro('/',false,storage));rememberIntro(storage);assert.equal(values.get(INTRO_KEY),'1');assert.ok(!readIntro('/',false,storage));assert.doesNotThrow(()=>rememberIntro({setItem(){throw Error('blocked')}}));assert.ok(!readIntro('/',false,{getItem(){throw Error('blocked')}}));});
test('automatic entrance remains within four seconds including exit',()=>{assert.equal(INTRO_DURATION,4000);assert.ok(INTRO_EXIT>0&&INTRO_EXIT<INTRO_DURATION)});
