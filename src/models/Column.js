export class Column {
  constructor(
    {
      name,
      label = null,
      type = "string",
      referenceTable = null,
      referenceFilter = null,
      mandatory = false,
      display = true,
      defaultValue = null,
    } = {},
    table = null
  ) {
    this.table = table;
    this.name = name;
    this.label = label || name;
    this.type = type;
    this.referenceTable = referenceTable;
    this.referenceFilter = referenceFilter;
    this.mandatory = mandatory;
    this.display = display;
    this.defaultValue = defaultValue;
  }
}
