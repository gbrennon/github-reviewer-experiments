// export abstract class Validator<T> {
//   public validate(value: T): void {
//     if (!this.isValid(value)) {
//     }
//   }
//
//   protected abstract isValid(value: T): boolean;
// }

interface ValidationRule<T> {
  (input: T): boolean | Promise<boolean>;
}

interface onErrorHandler {
  (errors: string[]): any;
}

const defaultOnError: onErrorHandler = (errors: string[]) => {
  throw new Error(
    `Validation failed with the following rules: ${errors.join(", ")}`
  );
};

export abstract class Validator<T> {
  private rules: ValidationRule<T>[];
  private onError: onErrorHandler;

  public constructor(
    rules: ValidationRule<T>[] = [],
    onError?: onErrorHandler
  ) {
    this.rules = rules;
    this.onError = onError || defaultOnError;
  }

  public async validate(input: T) {
    const failedRules = await Promise.all(
      this.rules.map((rule) => rule(input))
    );
    const errors = failedRules
      .map((ruleResult, index) =>
        ruleResult ? null : this.rules[index].toString()
      )
      .filter((errorMessage) => errorMessage !== null)
      .map((errorMessage) => errorMessage as string);

    if (errors.length > 0) {
      this.onError(errors);
    }
  }
}
//
// class CompanyNameValidator extends Validator<string> {}
//
// const companyName = "Acme Inc.";
// const validator = new CompanyNameValidator([
//   (input) => input.length > 0,
//   (input) => input.length < 100,
//   (input) => /[A-Z]/.test(input),
// ]);
