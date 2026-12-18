# Module 10 — Framework-Specific XSS

_Last verified: 2026-12-19_

## Objectives

- identify a framework's default escaping boundary;
- recognise explicit unsafe escape hatches;
- distinguish client rendering, server rendering, and URL handling;
- verify version-sensitive claims against official documentation and a local reproduction.

## 1. General review model

For any framework, answer:

1. Which interpolation forms escape by default?
2. Which APIs deliberately bypass escaping?
3. Does the framework sanitize rich HTML or only escape text?
4. How are URLs validated?
5. What changes during server-side rendering or hydration?
6. Which third-party components introduce their own sinks?
7. Which exact version was tested?

Framework defaults reduce risk; they do not make every data flow safe.

## 2. React and Next.js

Escaped interpolation is the default:

```jsx
<div>{userInput}</div>
```

The explicit HTML escape hatch is:

```jsx
<div dangerouslySetInnerHTML={{ __html: userInput }} />
```

Use a maintained sanitizer before this API when rich HTML is unavoidable. Review SSR, hydration, third-party components, and URL values separately. Do not rely on an unverified memory of how a specific React release handles a particular URL scheme; test the pinned version and consult its official documentation.

Next.js inherits React's rendering boundaries. Also review server components, route handlers, metadata generation, script components, and any raw HTML passed across the server/client boundary.

## 3. Angular and AngularJS

Modern Angular escapes ordinary interpolation and applies security-context sanitisation to relevant bindings. Dangerous code often involves explicit trust bypasses:

```ts
sanitizer.bypassSecurityTrustHtml(userInput)
```

Review every `bypassSecurityTrust*` call. A trusted value must have a narrowly defined, justified provenance.

AngularJS 1.x is end-of-life and has different template-expression risks. Label AngularJS material separately from modern Angular.

## 4. Vue and Nuxt

Escaped interpolation:

```vue
<div>{{ userInput }}</div>
```

Raw HTML insertion:

```vue
<div v-html="userInput"></div>
```

`v-html` is not a substitute for sanitisation. Review dynamic URLs, SSR, head management, custom directives, and components that wrap raw HTML APIs.

## 5. Svelte and SvelteKit

Ordinary interpolation escapes text. Raw HTML uses:

```svelte
<div>{@html userInput}</div>
```

Review SSR output, custom actions, head content, and third-party components with the same source-to-sink method.

## 6. jQuery

Avoid treating HTML strings as a general rendering mechanism:

```js
$('#output').html(userInput);
$('#output').append(userInput);
```

For plain text:

```js
$('#output').text(userInput);
```

Review selectors and APIs whose behaviour changes when a string looks like HTML. Version and exact API signatures matter.

## 7. Server template engines

| Engine | Usually escaped | Raw or dangerous form |
| --- | --- | --- |
| EJS | `<%= value %>` | `<%- value %>` |
| Handlebars | `{{ value }}` | `{{{ value }}}` |
| Pug | `#{value}` | `!{value}` |
| Jinja2 | `{{ value }}` with autoescape | `|safe`, disabled autoescape |
| Django templates | `{{ value }}` with autoescape | `|safe`, disabled autoescape |
| Thymeleaf | `th:text` | `th:utext` |
| Rails ERB | `<%= value %>` | `raw`, `html_safe` |

Defaults depend on configuration, file type, and version. Verify the application rather than memorise a table.

## 8. Framework review checklist

- pin and record versions;
- search for raw-HTML escape hatches;
- inspect custom sanitiser wrappers;
- review dynamic URL and style bindings;
- inspect SSR and hydration paths;
- test ordinary benign text as well as attack markers;
- add component-level regression tests;
- keep CSP independent of framework escaping.

## References

Use the official documentation for the exact release:

- [React](https://react.dev/)
- [Angular security](https://angular.dev/best-practices/security)
- [Vue security](https://vuejs.org/guide/best-practices/security)
- [Svelte](https://svelte.dev/docs)
- [Next.js](https://nextjs.org/docs)
- [Nuxt](https://nuxt.com/docs)
