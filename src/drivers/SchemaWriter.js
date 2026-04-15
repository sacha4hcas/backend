import { AbstractComponent } from "../core/AbstractComponent.js";

export class SchemaWriter extends AbstractComponent {
  constructor(databaseDriver = null) {
    super();
    this.databaseDriver = databaseDriver;
  }

  async createTable(name, label = null, parent = null) {
    void name;
    void label;
    void parent;
    this.assertImplemented("createTable");
  }

  async updateTable(table, name, label = null, parent = null) {
    void table;
    void name;
    void label;
    void parent;
    this.assertImplemented("updateTable");
  }

  async dropTable(table) {
    void table;
    this.assertImplemented("dropTable");
  }

  async createColumn(table, definition) {
    void table;
    void definition;
    this.assertImplemented("createColumn");
  }

  async updateColumn(table, column, definition) {
    void table;
    void column;
    void definition;
    this.assertImplemented("updateColumn");
  }

  async dropColumn(table, column) {
    void table;
    void column;
    this.assertImplemented("dropColumn");
  }
}
