# Security-Features-in-Compiler

A small browser-based C code analyzer that demonstrates how simple static checks can flag potentially unsafe coding patterns. Enter C source code in the page and select **Analyze Code** to see heuristic warnings.

> This is an educational demonstration, not a compiler or a security audit tool. Its pattern matching does not parse C, understand control flow, or prove that code is vulnerable or safe.

**Live Demo:** [Open the project demo](https://sudhar318.github.io/Security-Features-in-Compiler/)

## Features

- Analyzes C source pasted into a browser text area.
- Reports possible buffer-overflow risks when it sees `strcpy()` or `gets()` (unless `fgets()` also appears somewhere in the source).
- Flags declarations matching a basic uninitialized-integer pattern, `int name;`.
- Warns when it sees `malloc()` but no `free()` anywhere in the source.
- Flags a narrow pointer-dereference pattern.
- Warns about a possible format-string issue for `printf(variable)` calls.
- Displays either the matched warnings or a no-warning message.

These are educational pattern checks only. They are not full bounds checking, taint analysis, or static vulnerability analysis, and may produce false positives or miss vulnerabilities.

## Compiler Security Mechanisms

The project does **not** implement compiler phases or runtime/platform defenses such as stack canaries, ASLR, DEP/NX, or control-flow protections. It has no C parser, compiler backend, or native-code generation. It demonstrates a few lightweight source-pattern checks in JavaScript; the warnings are not substitutes for a real compiler, sanitizer, static analyzer, or security review.

## Tech Stack

- HTML for the page and code input
- CSS for presentation
- Vanilla JavaScript for heuristic analysis and rendering results
- No dependencies, package manager, or build step

## Run Locally

1. Download or clone the repository.
2. Open `index.html` in a modern browser.
3. Paste C code into the input area and choose **Analyze Code**.

Alternatively, serve the folder with a local static web server, then open its displayed local URL. For example, with Python installed:

```powershell
python -m http.server 8000
```

Open `http://localhost:8000` in your browser. No compilation or installation step is required.

## Example

Paste this sample into the analyzer:

```c
#include <stdio.h>
#include <stdlib.h>

int main(void) {
    int count;
    char *input;
    int *ptr;
    gets(input);
    *ptr;
    void *buffer = malloc(16);
    printf(input);
    return 0;
}
```

The current checks report possible buffer overflow, uninitialized variable, memory leak, unsafe pointer, and format-string issues. This result is driven by source text patterns only; the analyzer does not validate whether each warning is a real defect.