export class AbstractComponent {
  assertImplemented(methodName) {
    throw new Error(`${this.constructor.name}.${methodName} must be implemented in a concrete class.`);
  }
}
