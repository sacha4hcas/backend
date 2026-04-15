import { AbstractComponent } from "../core/AbstractComponent.js";
import { Table } from "../models/Table.js";
import { Column } from "../models/Column.js";

export class SchemaReader extends AbstractComponent {
  constructor(databaseDriver = null) {
    super();
    this.databaseDriver = databaseDriver;
  }

  async loadSchema() {
    if (!this.databaseDriver || !this.databaseDriver.database) {
      throw new Error("SchemaReader requires a DatabaseDriver with an attached Database.");
    }

    const database = this.databaseDriver.database;
    const tableNames = await this.getTableNames();

    database.tables = [];

    for (const tableName of tableNames) {
      const tableDefinition = await this.getTableDefinition(tableName);
      const currentTable = new Table({ ...tableDefinition, database });
      database.addTable(currentTable);

      const columnNames = await this.getColumnNames(tableName);
      for (const columnName of columnNames) {
        const columnDefinition = await this.getColumnDefinition(tableName, columnName);
        currentTable.addColumn(new Column(columnDefinition, currentTable));
      }
    }

    return database;
  }

  async getTableNames() {
    this.assertImplemented("getTableNames");
  }

  async getTableDefinition(tableName) {
    void tableName;
    this.assertImplemented("getTableDefinition");
  }

  async getTableColumns(tableName) {
    void tableName;
    this.assertImplemented("getTableColumns");
  }

  async getColumnNames(tableName) {
    void tableName;
    this.assertImplemented("getColumnNames");
  }

  async getColumnDefinition(tableName, columnName) {
    void tableName;
    void columnName;
    this.assertImplemented("getColumnDefinition");
  }
}
