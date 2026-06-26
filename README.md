# Indonesia Trivia Quiz

A responsive, interactive, and bilingual (English/Japanese) web-based trivia application. The project tests users on factual information about Indonesia through a modern interface utilizing a red-and-white theme.

## Features

* **Bilingual Support:** Persistent, real-time language toggling between English (EN) and Japanese (日本語) without page reloads.
* **Dynamic Randomization:** The order of the five questions and their respective multiple-choice options are randomized on every execution.
* **Interactive UI:** Includes state transitions, entrance animations, and immediate visual feedback for user selections.
* **Informative Explanations:** Displays detailed explanations for each answer immediately after selection.
* **Dynamic Results Screen:** Features an animated score progression bar and customized reward messages based on the final score.
* **Zero Dependencies:** Built entirely with Vanilla JavaScript, HTML5, and CSS3.

## Tech Stack

* **HTML5:** Semantic structure and accessibility.
* **CSS3:** Custom variables, flexbox, keyframe animations, and responsive design.
* **Vanilla JavaScript (ES6+):** DOM manipulation, state management, array shuffling (Fisher-Yates algorithm), and dynamic content rendering.

## Getting Started

This project operates without build tools or external dependencies.

1. **Clone the repository:**
   ```bash
   git clone [https://github.com/yourusername/indonesia-trivia.git](https://github.com/yourusername/indonesia-trivia.git)

```

2. **Navigate to the directory:**
```bash
cd indonesia-trivia

```


3. **Execute:**
Open the `index.html` file in a web browser.

## Project Structure

```text
/
├── index.html    # Main HTML structure
├── style.css     # Styling, animations, and theme variables
└── script.js     # Quiz logic, text data, and state management

```

## Customization

To modify questions, edit the `textData` object within `script.js`. Ensure both the `ja` (Japanese) and `en` (English) arrays are updated symmetrically.

```javascript
// Example Question Object
{ 
    q: "Question text", 
    options: ["Option 1", "Option 2", "Option 3"], 
    answer: 1, // 0-based index of the correct option
    explanation: "Detailed explanation text."
}

```

## License

This project is open-source and available under the [MIT License](https://www.google.com/search?q=LICENSE).
