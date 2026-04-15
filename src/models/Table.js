export class Table {
  constructor({ name, label = null, parent = null, database = null } = {}) {
    this.name = name;
    this.label = label || name;
    this.parent = parent;
    this.columns = [];
    this.database = database;
  }

  addColumn(column) {
    column.table = this;
    this.columns.push(column);
    return column;
  }

  getColumn(name) {
    return this.columns.find((column) => column.name === name) || null;
  }
}
