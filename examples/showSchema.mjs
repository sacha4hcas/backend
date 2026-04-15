import { readFile } from "node:fs/promises";
import { Database } from "../src/models/Database.js";
import { DbJsonDriver } from "../src/drivers/json/DbJsonDriver.js";

async function main() {
  const dbJsonRaw = await readFile(new URL("../src/data/db.json", import.meta.url), "utf-8");
  const dbJson = JSON.parse(dbJsonRaw);

  const database = new Database(new DbJsonDriver(dbJson));
  await database.loadSchema();

  console.log(`Database: ${dbJson.label || dbJson.name}`);
  for (const table of database.tables) {
    console.log(`- Table: ${table.name} (${table.label})`);
    for (const column of table.columns) {
      const typeDetails =
        column.type === "reference" && column.referenceTable
          ? `${column.type} -> ${column.referenceTable}`
          : column.type;
      console.log(`  - Column: ${column.name} | type=${typeDetails} | mandatory=${column.mandatory}`);
    }
  }
}

main().catch((error) => {
  console.error("Failed to load schema:", error);
  process.exitCode = 1;
});
