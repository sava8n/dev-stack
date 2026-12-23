# Python style

## Origin

[Google Python Style Guide](https://google.github.io/styleguide/pyguide.html).
Only the rules that matter most; see the full guide for details.

## Formatting

- Max line length 100. Exceptions: long imports, URLs in comments.
- No backslash line continuation: wrap inside brackets instead.

## Imports

- `import x` or `from package import module`; don't import individual classes or functions.
  Exception: `typing` and `collections.abc` names may be imported directly.
- Absolute imports only; no relative imports.
- One import per line, at the top of the file.
- Group in this order: `__future__`, standard library, third-party, this repo. Sort each group.
- Use `as` only for name clashes or standard aliases like `np`.

## Naming

| Kind | Style |
|---|---|
| Modules, packages, functions, methods, variables, parameters | `lower_with_under` |
| Classes, exceptions, type aliases | `CapWords` |
| Constants | `CAPS_WITH_UNDER` |
| Internal (module or class private) | leading `_` |

- Descriptive names; no abbreviations, no type in the name (`names`, not `name_list`).
- Single letters only for counters/iterators, `e` in `except`, `f` in `with`.
- One leading underscore for private; avoid `__double` name mangling.
- Exception classes end in `Error`. Acronyms stay uppercase in `CapWords` (`HTTPError`).
- File names: `lower_with_under.py`, no dashes.

## Language rules

- **Defaults:** never mutable defaults (`[]`, `{}`) or calls like `time.time()`; use `None` and set it in the body.
- **None and truthiness:** `if x is None` / `is not None`. Use implicit falsiness for sequences (`if not items:`), never `== False`.
- **Exceptions:** no bare `except:`; catch `Exception` only to re-raise or at a deliberate isolation point. Keep `try` blocks small. Don't use `assert` for validation (fine in tests).
- **Comprehensions:** simple only; at most one `for` and one condition. Otherwise use a loop.
- **Lambdas and ternaries:** one-liners only; otherwise a nested function or full `if`.
- **Iteration:** `for k in d`, `for line in f`; not `.keys()` or `.readlines()`. Don't mutate a container while iterating it.
- **Resources:** always `with` for files, sockets, locks. Never rely on `__del__`.
- **Global state:** no mutable module-level state. Module constants are fine.
- **Classes:** no `@staticmethod` (use a module-level function); `@classmethod` only for alternate constructors. Plain public attributes over trivial getters/setters or properties.
- **Power features:** avoid metaclasses, monkey-patching, import hacks, reflection tricks. `dataclasses`, `enum`, `abc` are fine.
- **Main:** put logic in `main()` behind `if __name__ == "__main__":`. No side effects at import time.
- **Functions:** consider splitting past ~40 lines.

## Strings and logging

- f-strings (or `%`/`.format`) for formatting, not `+`. In loops, collect parts and `"".join()` them.
- Logging: pass a pattern and arguments, not an f-string: `logger.info("Loaded %s rows", n)`.
- Error messages state the actual condition and show values clearly (`f"{path=}"`).
- One quote style per file.

## Type annotations

- Annotate public APIs; skip `self`, `cls` and `__init__` returns.
- `X | None`, never implicit Optional (`x: str = None`).
- Built-in generics (`list[int]`, `dict[str, int]`); `collections.abc` types (`Sequence`, `Mapping`) for parameters. No `typing.List`/`Dict`.
- Always parameterize generics (`Sequence[str]`, not bare `Sequence`).
- No new `# type:` comments; use annotations.
- Long signatures: one parameter per line with a trailing comma.

## Docstrings

- `"""Triple double quotes."""` Summary line ≤ 80 chars, ends with a period; blank line before any detail.
- Required for public modules, classes and functions; not for private (`_name`) code.
- Function sections, each entry `name: description` with a hanging indent:

  ```python
  def fetch(url: str, retries: int = 3) -> bytes:
      """Downloads the body of a URL.

      Args:
          url: Address to fetch.
          retries: Attempts before giving up.

      Returns:
          The response body.

      Raises:
          ConnectionError: If every attempt fails.
      """
  ```

- Generators use `Yields:` instead of `Returns:`. Classes describe what an instance is and list public `Attributes:`.
