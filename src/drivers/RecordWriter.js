import { AbstractComponent } from "../core/AbstractComponent.js";

export class RecordWriter extends AbstractComponent {
  constructor(databaseDriver = null) {
    super();
    this.databaseDriver = databaseDriver;
  }

  async createRecord(table, data) {
    void table;
    void data;
    this.assertImplemented("createRecord");
  }

  async updateRecords(table, filter, data) {
    void table;
    void filter;
    void data;
    this.assertImplemented("updateRecords");
  }

  async deleteRecords(table, filter) {
    void table;
    void filter;
    this.assertImplemented("deleteRecords");
  }
}
