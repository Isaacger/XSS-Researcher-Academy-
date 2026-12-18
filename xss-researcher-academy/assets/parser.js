import { appendLog, createProofChannel, describeTree } from './lab.js';

const form = document.querySelector('#parser-form');
const input = document.querySelector('#payload');
const contextSelect = document.querySelector('#context');
const sinkSelect = document.querySelector('#sink');
const preview = document.querySelector('#preview');
const serialized = document.querySelector('#serialized');
const nodeTree = document.querySelector('#node-tree');
const expectation = document.querySelector('#expectation');
const eventLog = document.querySelector('#event-log');
const counter = document.querySelector('#proof-count');
const resetButton = document.querySelector('#reset');
const exampleButtons = [...document.querySelectorAll('[data-example]')];

const harmlessImage = (label) => `<img src="data:image/png;base64,invalid" onerror="window.__xssLabProof('${label}')">`;
const examples = {
  encoded: {
    input: '&lt;img src="data:image/png;base64,invalid" onerror="window.__xssLabProof(\'entity\')"&gt;',
    context: 'div',
    sink: 'innerHTML',
    expected: 'A single text node is created. No image element exists and the proof counter remains zero.',
  },
  event: {
    input: harmlessImage('event-handler'),
    context: 'div',
    sink: 'innerHTML',
    expected: 'An img element is created. Its asynchronous error event invokes the local proof function once.',
  },
  script: {
    input: '<script>window.__xssLabProof(\'script-element\')<\/script>',
    context: 'div',
    sink: 'innerHTML',
    expected: 'A script element exists in the serialized DOM, but fragment parsing prevents its execution. The counter remains zero.',
  },
  safe: {
    input: harmlessImage('safe-sink'),
    context: 'div',
    sink: 'textContent',
    expected: 'The complete string becomes one text node. No img element or event handler is created.',
  },
  textarea: {
    input: `</textarea>${harmlessImage('textarea-fragment')}`,
    context: 'textarea',
    sink: 'innerHTML',
    expected: 'The textarea fragment keeps the input as text. Unlike server reflection into a document, no sibling img escapes into a parent.',
  },
  table: {
    input: '<table><div id="fostered">foster</div><tr><td>cell</td></tr></table>',
    context: 'div',
    sink: 'innerHTML',
    expected: 'Tree construction moves the div before the table. No script execution is expected.',
  },
};

const proof = createProofChannel(counter, (label, count) => {
  appendLog(eventLog, `Proof ${count}: ${label} executed in the local page.`);
});

function updateEvidence(context) {
  serialized.textContent = context.innerHTML || '(empty)';
  nodeTree.textContent = describeTree(context);
}

function selectExample(name) {
  const example = examples[name];
  if (!example) return;
  input.value = example.input;
  contextSelect.value = example.context;
  sinkSelect.value = example.sink;
  expectation.textContent = example.expected;
  for (const button of exampleButtons) {
    const selected = button.dataset.example === name;
    button.classList.toggle('active', selected);
    button.setAttribute('aria-pressed', String(selected));
  }
}

function resetOutput() {
  proof.reset();
  preview.replaceChildren();
  const empty = document.createElement('p');
  empty.className = 'empty-state';
  empty.textContent = 'Run an experiment to attach the parsed fragment.';
  preview.append(empty);
  serialized.textContent = 'No fragment rendered.';
  nodeTree.textContent = 'No nodes to inspect.';
  eventLog.replaceChildren();
  appendLog(eventLog, 'Awaiting input.');
}

function runExperiment(event) {
  event.preventDefault();
  proof.reset();
  eventLog.replaceChildren();
  const context = document.createElement(contextSelect.value);
  const value = input.value;
  const sink = sinkSelect.value;
  context[sink] = value;
  preview.replaceChildren(context);
  updateEvidence(context);
  appendLog(eventLog, `Assigned ${value.length} characters to ${context.localName}.${sink}.`);
  appendLog(eventLog, `Observed ${context.querySelectorAll('*').length} descendant element(s) after parsing.`);
}

for (const button of exampleButtons) {
  button.addEventListener('click', () => selectExample(button.dataset.example));
}
form.addEventListener('submit', runExperiment);
resetButton.addEventListener('click', () => {
  selectExample('encoded');
  resetOutput();
  input.focus();
});

selectExample('encoded');
