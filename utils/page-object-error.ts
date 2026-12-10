export function createPageObjectError(
  methodName: string,
  expected: string,
  actual: string,
  error: unknown,
): Error {
  const errorMessage =
    error instanceof Error ? error.message : String(error ?? "Unknown error");

  return new Error(
    `${methodName} failed. Expected: ${expected}. Actual: ${actual}. Error: ${errorMessage}`,
  );
}
