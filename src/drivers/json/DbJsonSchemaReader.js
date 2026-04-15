import { SchemaReader } from "../SchemaReader.js";

export class DbJsonSchemaReader extends SchemaReader {
  getJsonDatabase() {
    if (!this.databaseDriver || !this.databaseDriver.dbJson) {
      throw new Error("DbJsonSchemaReader requires a DbJsonDriver with a dbJson payload.");
    }

    return this.databaseDriver.dbJson;
  }

  getTableObject(tableName) {
    const dbJson = this.getJsonDatabase();
    const table = (dbJson.tables || []).find((item) => item.name === tableName);

    if (!table) {
      throw new Error(`Table not found in dbJson: ${tableName}`);
    }

    return table;
  }

  async getTableNames() {
    const dbJson = this.getJsonDatabase();
    return (dbJson.tables || []).map((table) => table.name);
  }

  async getTableDefinition(tableName) {
    const table = this.getTableObject(tableName);
    return {
      name: table.name,
      label: table.label || table.name,
      parent: table.parent || null,
    };
  }

  async getTableColumns(tableName) {
    const table = this.getTableObject(tableName);
    return table.columns || [];
  }

  async getColumnNames(tableName) {
    const columns = await this.getTableColumns(tableName);
    return columns.map((column) => column.name);
  }

  async getColumnDefinition(tableName, columnName) {
    const columns = await this.getTableColumns(tableName);
    const column = columns.find((item) => item.name === columnName);

    if (!column) {
      throw new Error(`Column not found in table ${tableName}: ${columnName}`);
    }

    return {
      name: column.name,
      label: column.label || column.name,
      type: column.type || "string",
      referenceTable: column.referenceTable || null,
      referenceFilter: column.referenceFilter || null,
      mandatory: Boolean(column.mandatory),
      display: column.display !== false,
      defaultValue: column.defaultValue ?? null,
    };
  }
}
