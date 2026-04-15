import { AbstractComponent } from "../core/AbstractComponent.js";
import { SchemaReader } from "./SchemaReader.js";

export class DatabaseDriver extends AbstractComponent {
  constructor({
    schemaReader = null,
    recordReader = null,
    recordWriter = null,
    schemaWriter = null,
  } = {}) {
    super();

    this.database = null;
    this.schemaReader = schemaReader;
    this.recordReader = recordReader;
    this.recordWriter = recordWriter;
    this.schemaWriter = schemaWriter;

    this.attachSubDrivers();
  }

  setDatabase(database) {
    this.database = database;
    this.attachSubDrivers();
    return this;
  }

  attachSubDrivers() {
    if (this.schemaReader) {
      this.schemaReader.databaseDriver = this;
    }

    if (this.recordReader) {
      this.recordReader.databaseDriver = this;
    }

    if (this.recordWriter) {
      this.recordWriter.databaseDriver = this;
    }

    if (this.schemaWriter) {
      this.schemaWriter.databaseDriver = this;
    }
  }

  async loadSchema() {
    if (!this.schemaReader) {
      this.schemaReader = new SchemaReader(this);
    }

    return this.schemaReader.loadSchema();
  }
}
