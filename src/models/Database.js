export class Database {
  constructor(databaseDriver = null) {
    this.databaseDriver = null;
    this.tables = [];

    if (databaseDriver) {
      this.setDriver(databaseDriver);
    }
  }

  setDriver(databaseDriver) {
    this.databaseDriver = databaseDriver;
    this.databaseDriver.setDatabase(this);
    return this;
  }

  async loadSchema() {
    if (!this.databaseDriver) {
      throw new Error("No database driver attached to this Database instance.");
    }

    return this.databaseDriver.loadSchema();
  }

  addTable(table) {
    table.database = this;
    this.tables.push(table);
    return table;
  }

  getTable(name) {
    return this.tables.find((table) => table.name === name) || null;
  }
}
