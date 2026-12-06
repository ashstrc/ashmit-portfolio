import test from 'node:test';
import assert from 'node:assert/strict';
import {solve,preset,algorithms} from './pathfinding.js';
const board=(overrides={})=>({rows:5,cols:7,cells:Array(35).fill(0),start:14,goal:20,...overrides});
test('unweighted shortest route',()=>{for(const algorithm of ['astar','dijkstra','bfs']){const r=solve(board({algorithm}));assert.equal(r.steps,6);assert.equal(r.cost,6);}});
test('weighted searches avoid costly terrain',()=>{const b=board();for(let i=15;i<20;i++)b.cells[i]=2;for(const algorithm of ['astar','dijkstra']){const r=solve({...b,algorithm});assert.equal(r.cost,8);}assert.equal(solve({...b,algorithm:'bfs'}).cost,26);});
test('unreachable goal',()=>{const b=board();for(let y=0;y<5;y++)b.cells[y*7+3]=1;for(const algorithm of Object.keys(algorithms)){const r=solve({...b,algorithm});assert.equal(r.found,false);assert.equal(r.cost,null);}});
test('all algorithms return adjacent legal cells',()=>{const b=board();b.cells[17]=1;for(const algorithm of Object.keys(algorithms)){const r=solve({...b,algorithm});assert.equal(r.path[0],b.start);assert.equal(r.path.at(-1),b.goal);for(let j=1;j<r.path.length;j++){const a=r.path[j-1],c=r.path[j];assert.equal(Math.abs(Math.floor(a/7)-Math.floor(c/7))+Math.abs(a%7-c%7),1);assert.notEqual(b.cells[c],1);}}});
test('presets preserve endpoints',()=>{for(const type of ['maze','terrain','random']){const c=preset(5,7,type,14,20);assert.equal(c.length,35);assert.equal(c[14],0);assert.equal(c[20],0);}});
