---
name: "Vitest Testing Guidelines"
description: "Guidance for Angular unit tests using Vitest."
applyTo: "**/*.spec.ts"
---

# Vitest Testing Guidelines

1. Use Vitest APIs such as describe(),
   it(), expect() and vi.fn().

2. Use Angular TestBed for component
   testing where appropriate.

3. Follow the existing testing setup.

4. Test successful and unsuccessful
   scenarios.

5. Include edge cases.

6. Test observable and asynchronous
   behavior appropriately.

7. Do not assume Jasmine or Karma.

8. Inspect the package scripts before
   running tests.