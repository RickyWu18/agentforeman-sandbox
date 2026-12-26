# agentforeman-sandbox

Throwaway repository for testing AgentForeman end to end.

## Checks

`node --test` runs the tests, a syntax check and a format check (LF line endings, no trailing
whitespace, no tab indentation, exactly one newline at the end) on every `.js` file.

To run the same checks on the staged content before each commit, enable the hook once per clone:

```sh
git config core.hooksPath .githooks
```
