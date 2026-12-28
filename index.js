/**
Check if a value implements the `Disposable` protocol (`Symbol.dispose`).

@param {unknown} value - The value to check.
@returns {boolean} Whether the value has a `Symbol.dispose` method.
*/
export default function hasDisposable(value) {
  if (
    value === null ||
    (typeof value !== "object" && typeof value !== "function")
  ) {
    return false;
  }

  const { dispose } = Symbol;
  return typeof dispose === "symbol" && typeof value[dispose] === "function";
}

/**
Check if a value implements the `AsyncDisposable` protocol (`Symbol.asyncDispose`).

@param {unknown} value - The value to check.
@returns {boolean} Whether the value has a `Symbol.asyncDispose` method.
*/
export function hasAsyncDisposable(value) {
  if (
    value === null ||
    (typeof value !== "object" && typeof value !== "function")
  ) {
    return false;
  }

  const { asyncDispose } = Symbol;
  return (
    typeof asyncDispose === "symbol" &&
    typeof value[asyncDispose] === "function"
  );
}
