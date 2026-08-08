# NLP Text Analyzer

## Overview

A browser-based **Natural Language Processing (NLP) Text Analyzer** that demonstrates basic text preprocessing and NLP concepts using HTML, CSS, and JavaScript.

The application allows users to enter text and analyze it using three different operations:

* **Vocabulary Extraction**
* **Bag of Words**
* **Simulated Word Embeddings**

The project is designed as a simple interactive demonstration of fundamental NLP concepts.

---

## Features

* **Text Preprocessing**

  * Converts text to lowercase.
  * Removes punctuation and special characters.
  * Splits text into individual words.
  * Removes common stopwords.

* **Vocabulary Extraction**

  * Identifies unique words from the input.
  * Displays the total number of unique words.

* **Bag of Words**

  * Counts the frequency of each word.
  * Displays each word with its corresponding frequency.

* **Word Embeddings**

  * Generates simulated 3-dimensional vectors for each unique word.
  * Demonstrates the basic idea of representing words as numerical vectors.

---

## How It Works

### Text Preprocessing

The entered text is first processed by:

1. Converting all characters to lowercase.
2. Removing punctuation and special characters.
3. Splitting the text into words.
4. Removing predefined stopwords.

### Vocabulary

After preprocessing, duplicate words are removed to create a vocabulary containing only unique words.

### Bag of Words

The Bag of Words model represents text using word frequencies.

For example:

**Input:**

```text
I love NLP and I love machine learning.
```

After preprocessing:

```text
love, nlp, love, machine, learning
```

The resulting Bag of Words can be represented as:

```text
love: 2
nlp: 1
machine: 1
learning: 1
```

### Word Embeddings

The application generates simulated 3-dimensional vectors for each unique word.

Example:

```text
machine: [0.421, 0.735, 0.192]
learning: [0.812, 0.341, 0.654]
```

These vectors are **randomly generated for demonstration purposes** and are not trained word embeddings.

---

## Technologies Used

| Technology           | Purpose                                      |
| -------------------- | -------------------------------------------- |
| **HTML**             | Structure of the web application             |
| **CSS**              | Styling and layout                           |
| **JavaScript**       | NLP processing and application functionality |
| **DOM Manipulation** | Updating results dynamically                 |

---

## Project Structure

| File           | Description                          |
| -------------- | ------------------------------------ |
| `bow.html`     | Main HTML page                       |
| `style.css`    | Application styling                  |
| `script.js`    | NLP processing and application logic |
| `README.md`    | Project documentation                |
| `screenshots/` | Project screenshots                  |

---

## How to Run

No installation or external dependencies are required.

1. Clone the repository:

```bash
git clone https://github.com/qadeesanoor/NLP-Bag-of-Words.git
```

2. Open the project folder.

3. Open `bow.html` in any modern web browser.

4. Enter text into the text box.

5. Select one of the available analysis options.

---

## Example

### Input

```text
Natural language processing is a field of artificial intelligence.
```

### Vocabulary

```text
natural, language, processing, field, artificial, intelligence
```

### Bag of Words

```text
natural: 1
language: 1
processing: 1
field: 1
artificial: 1
intelligence: 1
```

---

## Limitations

* The application uses a predefined list of stopwords.
* Text preprocessing is currently designed for basic English text.
* The Word Embeddings feature uses randomly generated vectors.
* The project does not use a trained NLP model.

---

## Future Improvements

* Add **TF-IDF** representation.
* Add **N-gram** analysis.
* Add real **Word2Vec** or **GloVe** embeddings.
* Add sentiment analysis.
* Add text statistics and visualizations.
* Support multiple languages.
* Add charts for word frequencies.
* Improve the text preprocessing pipeline.

---


