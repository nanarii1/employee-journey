import test from "node:test";
import assert from "node:assert/strict";
import {assigned,progress,toggleTask,visibleTasks,validCompleted,resetProgress} from "../model.mjs";
test("role-specific checklist",()=>{assert(assigned("alex").some(t=>t.id==="code"));assert(!assigned("alex").some(t=>t.id==="data"));assert(assigned("jules").some(t=>t.id==="data"));});
test("progress computation",()=>{assert.deepEqual(progress("alex",["welcome","access"]),{done:2,total:7,percent:29});});
test("toggle is reversible",()=>{assert.deepEqual(toggleTask("alex",[],"welcome"),["welcome"]);assert.deepEqual(toggleTask("alex",["welcome"],"welcome"),[]);});
test("invalid tasks and duplicates excluded",()=>{assert.deepEqual(validCompleted("alex",["welcome","welcome","data","invalid"]),["welcome"]);assert.deepEqual(toggleTask("alex",[],"data"),[]);});
test("filters reflect completion",()=>{assert.equal(visibleTasks("jules",["welcome"],"complete").length,1);assert.equal(visibleTasks("jules",["welcome"],"remaining").length,6);});
test("unknown profile is safe",()=>{assert.deepEqual(progress("unknown",["welcome"]),{done:0,total:0,percent:0});});

test("reset affects only selected profile",()=>{const data={alex:["access"],jules:["welcome"]};assert.deepEqual(resetProgress(data,"alex"),{alex:[],jules:["welcome"]});assert.deepEqual(data,{alex:["access"],jules:["welcome"]});assert.deepEqual(resetProgress(data,"unknown"),data);});
