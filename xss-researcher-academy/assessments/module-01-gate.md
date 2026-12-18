# Module 1 Gate Assessment

_Last verified: 2026-12-19_

## Instructions

Answer all eight questions without copying a payload list. For each answer, name the parser, state, predicted DOM, and execution outcome where relevant. After writing your answers, use the local labs to verify any uncertainty and record corrections.

Passing standard: all eight answers demonstrate the required model. A correct final string with an incorrect explanation does not pass.

## Question 1 — Attribute state

```html
<div title="USER_INPUT">content</div>
```

Which tokenizer state processes the input? Which literal delimiter ends the value? Why does the other quote character not perform the same role? What is the safe plain-text output strategy?

## Question 2 — Script data and JavaScript strings

```html
<script>
  const value = "USER_INPUT";
</script>
```

Which two parsing layers matter? Why is an HTML image string not automatically parsed as an image? How can a literal `</script>` affect the outer HTML element? What design avoids inline dynamic JavaScript?

## Question 3 — Fragment-created script

```js
output.innerHTML = USER_INPUT;
```

Compare a fragment-created `script` element with an image containing an error handler. Predict the DOM and harmless proof count for each. Why is script non-execution not a complete defence?

## Question 4 — Character references

```js
div.innerHTML = '&lt;img src=x onerror=console.log(1)&gt;';
```

What is the div's `textContent`? How many image elements exist? Does the handler execute? Explain why decoded `<` is not re-tokenised as a start tag.

## Question 5 — Tree construction

```html
<table><div id="marker">hello</div><tr><td>cell</td></tr></table>
```

Where does the div appear in the resulting DOM? Which tree-construction behaviour explains the result?

## Question 6 — Fragment versus document context

Compare:

```js
textarea.innerHTML = USER_INPUT;
```

with:

```html
<textarea>USER_INPUT</textarea>
```

Why must you not assume that the same closing-tag string has identical results in both cases?

## Question 7 — Source-to-sink tracing

```js
const value = location.search.slice(1);
document.body.innerHTML = value;
```

Identify the source, transformation, sink, and unsafe assumption. Provide the safe alternative for plain text and explain why a template literal would not sanitize the value.

## Question 8 — Timing and evidence

```html
<img src="data:image/png;base64,invalid" onerror="window.__xssLabProof('gate')">
```

When does the handler run relative to element creation? What evidence would you collect to show that the image element exists and the event executed? What could prevent or change the observation?

## Review rubric

| Competency | Demonstrated by |
| --- | --- |
| Tokenizer reasoning | Correct states and delimiters |
| Layer reasoning | HTML, JavaScript, URL, and decoding are not conflated |
| DOM reasoning | Predicted nodes and serialization match observation |
| Execution reasoning | Timing and fragment-created script behaviour are correct |
| Security reasoning | Safe sink and defence-in-depth choices are explicit |
| Evidence reasoning | Claims are verified with harmless, reproducible observations |
