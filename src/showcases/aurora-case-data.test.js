import test from 'node:test';import assert from 'node:assert/strict';
import {release,layers,experiments,deferredGzip,deferredPercent} from './aurora-case-data.js';
import {getPage,sitemapRoutes} from '../seo-data.js';
import {pageLabel} from '../../server/analytics.mjs';
test('release data preserves documented checkpoint and bundle arithmetic',()=>{assert.equal(release.tests,49);assert.equal(deferredGzip,76758);assert.equal(deferredPercent.toFixed(1),'36.4');assert.match(release.testedCommit,/^[a-f0-9]{40}$/)});
test('architecture links and experiment routes exist in the SEO registry',()=>{assert.equal(new Set(layers.map(x=>x.id)).size,layers.length);assert.equal(experiments.length,6);for(const path of [...layers.flatMap(l=>l.links.map(x=>x[1])),...experiments.map(x=>x[1])])assert.ok(!getPage(path).missing);assert.ok(sitemapRoutes().includes('/projects/midnight-aurora'));assert.equal(pageLabel('/projects/midnight-aurora'),'Midnight Aurora')});
