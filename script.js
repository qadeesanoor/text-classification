const inputText = document.getElementById("inputText");
const outputBox = document.getElementById("outputBox");

const stopwords = [
"is", "am", "are", "was", "were",
"to", "for", "and", "in", "on",
"of", "the", "a", "an", "by",
"with", "it", "this", "that",
"as", "at", "be"
];

function preprocess(text) {
return text
.toLowerCase()
.replace(/[^a-z0-9\s]/g, "")
.split(/\s+/)
.filter(word => word && !stopwords.includes(word));
}

// Vocabulary
document.getElementById("vocabBtn").onclick = () => {
const words = preprocess(inputText.value);
const unique = [...new Set(words)];

outputBox.textContent =
`Vocabulary (${unique.length} unique words):\n\n${unique.join(", ")}`;
};

// Bag of Words
document.getElementById("bowBtn").onclick = () => {
const words = preprocess(inputText.value);
const bow = {};

words.forEach(word => {
bow[word] = (bow[word] || 0) + 1;
});

let output = "Bag of Words (word frequency):\n\n";

for (const [word, count] of Object.entries(bow)) {
output += `${word}: ${count}\n`;
}

outputBox.textContent = output;
};

// Simulated Word Embeddings
document.getElementById("embedBtn").onclick = () => {
const words = preprocess(inputText.value);
const unique = [...new Set(words)];

let output = "Word Embeddings (Simulated 3D vectors):\n\n";

unique.forEach(word => {
const vector = [
Math.random().toFixed(3),
Math.random().toFixed(3),
Math.random().toFixed(3)
];

```
output += `${word}: [${vector.join(", ")}]\n`;
```

});

outputBox.textContent = output;
};
