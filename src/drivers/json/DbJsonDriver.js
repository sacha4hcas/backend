import { DatabaseDriver } from "../DatabaseDriver.js";
import { DbJsonSchemaReader } from "./DbJsonSchemaReader.js";

export class DbJsonDriver extends DatabaseDriver {
  constructor(dbJson = {}) {
    super({
      schemaReader: new DbJsonSchemaReader(),
    });

    this.dbJson = dbJson;
  }

  setDbJson(dbJson) {
    this.dbJson = dbJson;
    return this;
  }
}
