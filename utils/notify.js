const { readDB } = require('../db');

// This notifies a task's assignee that something happened to their task.
async function notifyAssignee(task) {
  if (task.assigneeId == null) {
    return true;
  }

  const db = await readDB();
  const assignee = db.users.find((u) => u.id === task.assigneeId);

  if (!assignee) {
    return true;
  }

  console.log(`Notifying ${assignee.name} about task "${task.title}"`);
  return true;
}

module.exports = { notifyAssignee };
