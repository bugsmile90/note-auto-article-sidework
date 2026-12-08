import assert from "node:assert/strict";
import { test } from "node:test";

test("a missing 「。」 reported on the closing ::: of a Zenn box is a false alarm; other errors stay", async () => {
  const { boxMarkerPeriod } = await import("../scripts/lib/writer-core.mjs");
  const lines = [":::message", "公式ページで確認してください。", ":::", "句点のない文"];
  const rule = "preset-ja-technical-writing/ja-no-mixed-period";
  assert.equal(boxMarkerPeriod({ ruleId: rule, line: 3 }, lines), true);
  assert.equal(boxMarkerPeriod({ ruleId: rule, line: 4 }, lines), false);
  assert.equal(boxMarkerPeriod({ ruleId: "preset-ja-technical-writing/no-mix-dearu-desumasu", line: 3 }, lines), false);
});
