# magpie-middleware-dedupe-reasoning

Magpie gateway middleware that normalizes reasoning fields on `assistant` messages and removes duplicate `reasoning` / `reasoning_details` keys so strict upstream parsers (such as NVIDIA NIM or Rust serde frontends) do not reject requests with `duplicate field`.

## Install

```bash
magpie plugin add [https://github.com/](https://github.com/GLASS20/magpie-middleware-dedupe-reasoning)GLASS20/magpie-middleware-dedupe-reasoning
```

## How it works

Before a request leaves the Magpie gateway (`onRequest`), it inspects `body.messages` for `role === "assistant"` messages containing `reasoning` or `reasoning_details`, preserves the reasoning text in `reasoning_content` when present/non-empty, and deletes the duplicate alias fields.
