export function createProofChannel(counterElement, onProof) {
  let count = 0;
  const record = (label = 'proof') => {
    count += 1;
    counterElement.value = String(count);
    counterElement.textContent = String(count);
    onProof?.(label, count);
  };
  window.__xssLabProof = record;
  return {
    record,
    reset() {
      count = 0;
      counterElement.value = '0';
      counterElement.textContent = '0';
    },
  };
}

export function describeTree(root) {
  const lines = [];
  const visit = (node, depth) => {
    const indent = '  '.repeat(depth);
    if (node.nodeType === Node.ELEMENT_NODE) {
      const attributes = [...node.attributes]
        .map((attribute) => ` ${attribute.name}="${attribute.value}"`)
        .join('');
      lines.push(`${indent}<${node.localName}${attributes}>`);
      for (const child of node.childNodes) visit(child, depth + 1);
      return;
    }
    if (node.nodeType === Node.TEXT_NODE) {
      lines.push(`${indent}#text ${JSON.stringify(node.data)}`);
      return;
    }
    if (node.nodeType === Node.COMMENT_NODE) {
      lines.push(`${indent}#comment ${JSON.stringify(node.data)}`);
    }
  };
  for (const child of root.childNodes) visit(child, 0);
  return lines.join('\n') || '(empty)';
}

export function appendLog(logElement, message) {
  const item = document.createElement('li');
  item.textContent = message;
  logElement.append(item);
}
