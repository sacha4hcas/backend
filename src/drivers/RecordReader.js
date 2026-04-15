import { AbstractComponent } from "../core/AbstractComponent.js";

export class RecordReader extends AbstractComponent {
  constructor(databaseDriver = null) {
    super();
    this.databaseDriver = databaseDriver;
  }

  async getRecords(table, filter = null) {
    void table;
    void filter;
    this.assertImplemented("getRecords");
  }

  async getCursor(table, filter = null, options = null) {
    void table;
    void filter;
    void options;
    this.assertImplemented("getCursor");
  }
}
