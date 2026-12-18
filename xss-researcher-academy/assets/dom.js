import { createProofChannel, describeTree } from './lab.js';

const input = document.querySelector('#dom-payload');
const preview = document.querySelector('#dom-preview');
const serialized = document.querySelector('#dom-serialized');
const tree = document.querySelector('#dom-tree');
const counter = document.querySelector('#proof-count');
const activeSink = document.querySelector('#active-sink');
const modeLabel = document.querySelector('#mode-label');
const example = '<img src="data:image/png;base64,invalid" onerror="window.__xssLabProof(\'dom-hash-flow\')">';

const proof = createProofChannel(counter);

function readHash() {
  const fragment = window.location.hash.slice(1);
  try {
    return decodeURIComponent(fragment);
  } catch {
    return fragment;
  }
}

function syncHash(value) {
  window.history.replaceState(null, '', `${window.location.pathname}${value ? `#${value}` : ''}`);
  input.value = value;
}

function updateEvidence() {
  serialized.textContent = preview.innerHTML || '(empty)';
  tree.textContent = describeTree(preview);
}

function render(sink) {
  proof.reset();
  preview.replaceChildren();
  const value = readHash();
  input.value = value;
  if (sink === 'innerHTML') {
    preview.innerHTML = value;
    activeSink.textContent = 'innerHTML';
    modeLabel.textContent = 'Vulnerable HTML parsing';
    modeLabel.dataset.mode = 'vulnerable';
  } else {
    preview.textContent = value;
    activeSink.textContent = 'textContent';
    modeLabel.textContent = 'Safe text rendering';
    modeLabel.dataset.mode = 'safe';
  }
  updateEvidence();
}

document.querySelector('#load-example').addEventListener('click', () => {
  syncHash(example);
  input.focus();
});
document.querySelector('#clear-dom').addEventListener('click', () => {
  syncHash('');
  proof.reset();
  preview.replaceChildren();
  const empty = document.createElement('p');
  empty.className = 'empty-state';
  empty.textContent = 'Choose a sink to render the current hash value.';
  preview.append(empty);
  serialized.textContent = 'No output rendered.';
  tree.textContent = 'No nodes to inspect.';
  activeSink.textContent = 'Not selected';
  modeLabel.textContent = 'No sink selected';
  delete modeLabel.dataset.mode;
});
document.querySelector('#render-html').addEventListener('click', () => render('innerHTML'));
document.querySelector('#render-text').addEventListener('click', () => render('textContent'));
window.addEventListener('hashchange', () => {
  input.value = readHash();
});

syncHash(readHash() || example);
