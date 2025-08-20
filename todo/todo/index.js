"use strict";
const tasks = [];
function add(taskName){ tasks.push({ name: taskName, isDone: false }); }
function isDone(t){ return t.isDone; }
function isNotDone(t){ return !isDone(t); }
function list(){ return tasks.filter(isNotDone).map(t=>t.name); }
function done(name){ const i=tasks.findIndex(t=>t.name===name); if(i!==-1) tasks[i].isDone=true; }
function donelist(){ return tasks.filter(isDone).map(t=>t.name); }
function del(name){ const i=tasks.findIndex(t=>t.name===name); if(i!==-1) tasks.splice(i,1); }
module.exports = { add, list, done, donelist, del };
