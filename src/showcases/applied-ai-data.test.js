import test from 'node:test';import assert from 'node:assert/strict';
import {tasks,sourceCommit,taskSource,taskFolder,selectedTask} from './applied-ai-data.js';
import {getPage,sitemapRoutes} from '../seo-data.js';
import {catalogue,filterProjects,featuredProjects} from '../project-catalogue.js';
import {pageLabel} from '../../server/analytics.mjs';
test('six distinct documented tasks have pinned public source links and limitations',()=>{assert.deepEqual(tasks.map(t=>t.id),['01','02','03','04','05','06']);for(const t of tasks){assert.ok(taskSource(t).includes('/blob/'+sourceCommit+'/'+t.folder+'/'));assert.ok(taskFolder(t).includes('/tree/'+sourceCommit+'/'));assert.ok(t.pipeline.length>=3);assert.ok(t.limit.length>20)}});
test('task selection accepts known IDs and safely defaults',()=>{assert.equal(selectedTask('02').id,'02');assert.equal(selectedTask('invalid').id,'01')});
test('collection replaces duplicate medical catalogue entry while preserving legacy route',()=>{assert.equal(catalogue.length,9);assert.equal(featuredProjects.length,5);assert.ok(filterProjects({query:'medical qa'}).some(p=>p.id==='04'));assert.ok(sitemapRoutes().includes('/projects/applied-ai-collection'));assert.ok(!getPage('/projects/medical-qa-chatbot').missing);assert.ok(!sitemapRoutes().includes('/projects/medical-qa-chatbot'));assert.equal(pageLabel('/projects/applied-ai-collection'),'Applied AI Collection');assert.equal(pageLabel('/projects/medical-qa-chatbot'),'Medical QA chatbot')});
