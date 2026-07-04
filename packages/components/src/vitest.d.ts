// Makes the @testing-library/jest-dom matchers (toBeInTheDocument, toBeDisabled,
// toHaveAttribute, …) known to TypeScript in *.test.tsx files. The runtime
// registration happens in tests/setup.ts; this file supplies the types, since
// tsconfig's `src/**/*` include does not cover the tests/ setup file.
import '@testing-library/jest-dom/vitest';
