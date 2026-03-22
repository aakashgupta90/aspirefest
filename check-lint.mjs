import { ESLint } from "eslint";
import fs from "fs";

(async function main() {
  const eslint = new ESLint();
  const results = await eslint.lintFiles(["src/**/*.ts", "src/**/*.tsx"]);
  
  const errors = [];
  for (const result of results) {
    if (result.errorCount > 0) {
      const msgs = result.messages.filter(m => m.severity === 2).map(m => ({
        line: m.line,
        message: m.message,
        ruleId: m.ruleId
      }));
      if (msgs.length > 0) {
        errors.push({
          file: result.filePath,
          messages: msgs
        });
      }
    }
  }
  
  fs.writeFileSync("lint-errors.json", JSON.stringify(errors, null, 2));
})().catch((error) => {
  console.error(error);
  process.exit(1);
});
