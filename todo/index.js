'use strict';
// { name: タスクの名前, isDone: 完了しているかどうかの真偽値 }
const tasks = [];

/** タスクを追加する */
function add(taskName) {
  tasks.push({ name: taskName, isDone: false });
}

/** 完了したか */
function isDone(task) {
  return task.isDone;
}

/** 未完了か */
function isNotDone(task) {
  return !isDone(task);
}

/** 未完了タスク一覧 */
function list() {
  return tasks.filter(isNotDone).map(task => task.name);
}

/** 指定タスクを完了にする */
function done(taskName) {
  const indexFound = tasks.findIndex(task => task.name === taskName);
  if (indexFound !== -1) {
    tasks[indexFound].isDone = true;
  }
}

/** 完了タスク一覧 */
function donelist() {
  return tasks.filter(isDone).map(task => task.name);
}

/** 指定タスクを削除する */
function del(taskName) {
  const indexFound = tasks.findIndex(task => task.name === taskName);
  if (indexFound !== -1) {
    tasks.splice(indexFound, 1);
  }
}

module.exports = { add, list, done, donelist, del };
