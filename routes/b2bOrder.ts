--- /tmp/codefix-worktrees-thq4sdo0/worker-2/routes/b2bOrder.ts
+++ /tmp/codefix-worktrees-thq4sdo0/worker-2/routes/b2bOrder.ts
@@ -23 +23 @@
-         vm.runInContext('eval(orderLinesData)', sandbox, { timeout: 2000 })
+         vm.runInContext('eval(orderLinesData)', { timeout: 2000 })
