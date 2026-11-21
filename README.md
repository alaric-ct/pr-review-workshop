# PR Review Workshop

Sandbox repo for the PR review workshop. The code is a deliberately small slice
of an "Agent Portal" (TypeScript) that rates house risk and builds quotes.

There are two open PRs to review. **Do not merge them.**

## How we review PRs here

1. **The reviewer does not own the coder's mistakes.** Reviewers assist; the
   author is responsible for the code working.
2. **Authors self-review first.** A PR that is obviously unchecked AI output can
   be rejected without line-by-line review.
3. **PRs are small and focused.** Huge PRs, or PRs mixing unrelated changes,
   get rejected and split.
4. **What reviewers actually do:**
   - Make sure they understand the code.
   - **Look at the tests.** Tests are the proof. A new rating function needs
     tests for the happy path, the third party being down, insufficient data,
     and boundaries. If the proof is missing, ask for it.
5. **Prefix nitpicks** with `_nits_ :` so the author knows they're optional
   (see [Conventional Comments](https://conventionalcomments.org/)).
6. **Watch for anti-patterns:** folder structure not respected, rewriting
   existing helpers instead of reusing them (e.g. use `parser<T>()` from
   `src/shared/parser.ts`, `formatCurrency()` from `src/shared/format/`).

## Layout

```
src/
  shared/      generic, reusable building blocks (parser, logger, format/)
  utils/       small pure helpers
  schemas/     zod schemas
  vendors/     third-party clients
  quote/       quote domain
```

## Run

```
npm install
npm test
```
