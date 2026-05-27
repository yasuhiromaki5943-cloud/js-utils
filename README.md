# js-utils

A collection of simple, dependency-free JavaScript utility functions.

## Functions

### `clamp(value, min, max)`

Clamps a number within the given range.

```js
clamp(15, 0, 10); // => 10
clamp(-5, 0, 10); // => 0
clamp(5, 0, 10);  // => 5
```

### `capitalize(str)`

Capitalizes the first letter of a string.

```js
capitalize("hello"); // => "Hello"
```

### `unique(arr)`

Returns an array with duplicate values removed.

```js
unique([1, 2, 2, 3]); // => [1, 2, 3]
```

### `isNil(value)`

Returns `true` if the value is `null` or `undefined`.

```js
isNil(null);      // => true
isNil(undefined); // => true
isNil(0);         // => false
```

### `range(start, end, step?)`

Generates an array of numbers from `start` (inclusive) to `end` (exclusive).

```js
range(0, 5);     // => [0, 1, 2, 3, 4]
range(0, 10, 2); // => [0, 2, 4, 6, 8]
```

## Usage

```js
const { clamp, capitalize, unique, isNil } = require("./src/index");
```

## License

MIT
