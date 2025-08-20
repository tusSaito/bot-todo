// Description:
//   TODO を管理できるボットです
// Commands:
//   add <task>, done <task>, del <task>, list, donelist
"use strict";
const { App } = require("@slack/bolt");
const todo = require("todo");

const app = new App({
  token: process.env.SLACK_BOT_TOKEN,
  appToken: process.env.SLACK_APP_TOKEN,
  socketMode: true,
  logLevel: "debug"
});

app.message(/add (.+)/i, async ({ context, say }) => {
  const task = context.matches[1].trim(); if(!task) return;
  todo.add(task); await say(`追加しました: ${task}`);
});
app.message(/done (.+)/i, async ({ context, say }) => {
  const task = context.matches[1].trim(); if(!task) return;
  todo.done(task); await say(`完了にしました: ${task}`);
});
app.message(/del (.+)/i, async ({ context, say }) => {
  const task = context.matches[1].trim(); if(!task) return;
  todo.del(task); await say(`削除しました: ${task}`);
});
app.message(/^list$/i, async ({ say }) => {
  const items = todo.list();
  await say(items.length ? items.join("\n") : "（TODO はありません）");
});
app.message(/^donelist$/i, async ({ say }) => {
  const items = todo.donelist();
  await say(items.length ? items.join("\n") : "（完了した TODO はありません）");
});

(async ()=>{ await app.start(); console.log("? bot-todo started"); })();
