// Get DOM elements
const input = document.getElementById("markdown-input");
const preview = document.getElementById("preview");
const editBtn = document.getElementById("edit-btn");
const deleteBtn = document.getElementById("delete-btn");
const clearBtn = document.getElementById("clear-btn");

// Live Preview
input.addEventListener("input", () => {
  const markdownText = input.value;
  preview.innerHTML = parseMarkdown(markdownText);
});

// Markdown Parser (simple)
function parseMarkdown(text) {
  let html = text;

  // Headings
  html = html.replace(/^### (.*$)/gim, '<h3>$1</h3>');
  html = html.replace(/^## (.*$)/gim, '<h2>$1</h2>');
  html = html.replace(/^# (.*$)/gim, '<h1>$1</h1>');

  // Bold
  html = html.replace(/\*\*(.*)\*\*/gim, '<b>$1</b>');

  // Italic
  html = html.replace(/\*(.*)\*/gim, '<i>$1</i>');

  // Strikethrough
  html = html.replace(/~~(.*)~~/gim, '<s>$1</s>');

  // Links
  html = html.replace(/\[([^\]]+)\]\(([^)]+)\)/gim, '<a href="$2" target="_blank">$1</a>');

  // Line breaks
  html = html.replace(/\n/g, '<br>');

  return html;
}

// Edit button
editBtn.addEventListener("click", () => {
  input.focus();
});

// Delete preview content
deleteBtn.addEventListener("click", () => {
  preview.innerHTML = "";
});

// Clear both editor and preview
clearBtn.addEventListener("click", () => {
  input.value = "";
  preview.innerHTML = "";
});
