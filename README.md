# CompanyFlags examples

Small programs that read feature flags from [CompanyFlags](https://company-flags.com) with
[OpenFeature](https://openfeature.dev). There is no CompanyFlags SDK. Every example uses OpenFeature's own SDK and its
OFREP provider, so you can change your flag service later without touching your flag checks.

| Example | What it shows |
| --- | --- |
| [tenants](tenants) | One upload limit that brands inherit from their company, with one exception |
| [node](node) | Read a flag on a Node.js server |
| [nextjs](nextjs) | Choose a checkout in a Next.js Server Component, with the key kept on the server |
| [react](react) | Read a flag in the browser and update the page when it changes |
| [python](python) | Read a flag in Python |
| [go](go) | Read a flag in Go |
| [java](java) | Read a flag in Java |

## Before you start

1. [Create a free organization](https://app.company-flags.com/start) and
   [your first flag](https://company-flags.com/guide/quickstart), `new_checkout`, with its default set to `true`.
2. [Create a backend key](https://company-flags.com/quickstarts/overview#server) for the service `api` in Development.
3. Set both in your terminal. The key is secret, so keep it on the server.

```bash
export FLAGS_URL=https://acme.company-flags.com
export FLAGS_API_KEY=ff_default.dev.api.…
```

## Run one

Each command starts in the root of this repository.

```bash
cd node && npm install && npm start
cd python && python3 -m venv .venv && .venv/bin/pip install -r requirements.txt && .venv/bin/python flags.py
cd go && go run .
cd java && gradle run
cd nextjs && npm install && npm run dev      # open http://localhost:3000
```

Expect `new_checkout true STATIC`. `STATIC` means that the value is the flag's published default. Next.js shows
**Express checkout** and prints the same line in the terminal.

For React, copy `react/.env.example` to `react/.env.local`. Fill it in with your address and an **App** key for the
service `web`, which is public. Then run `npm install && npm run dev` in `react`.

## Give a customer its own value

In [tenants](tenants), Lumen and Bolt are brands of Globex. They get Globex's upload limit until one gets a limit of
its own. Your code only says who is asking.

1. In **Settings → Tenant levels**, choose **Companies › Brands**.
2. In **Tenants**, add the companies Acme (`acme`) and Globex (`globex`). Add the brands Lumen (`lumen`) and Bolt (`bolt`) under Globex.
3. Create a number flag, `max_upload_mb`, for the service `api`, with the default `100`.
4. Give Globex `500` and Lumen `1000`. Publish.

```bash
cd tenants && npm install && npm start
```

```text
Acme: 100 MB (TARGETING_MATCH)
Globex: 500 MB (TARGETING_MATCH)
Lumen, a brand of Globex: 1000 MB (TARGETING_MATCH)
Bolt, a brand of Globex: 500 MB (TARGETING_MATCH)
```

[How inheritance works](https://company-flags.com/guide/tenant-levels)

## More

[Quickstarts for every platform](https://company-flags.com/quickstarts/overview) ·
[OFREP reference](https://company-flags.com/reference/api/ofrep) ·
[Demo, no account needed](https://company-flags.com/demo)

These examples are under the [MIT License](LICENSE). CompanyFlags itself is proprietary.
