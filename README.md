# Coaster Quiz

A hard-mode browser quiz about roller coaster engineering, ride forces, launches, block zones, brakes, and track design.

## What It Does

- Shows twenty-five multiple-choice roller coaster questions.
- Shuffles answer order each time a question appears.
- Tracks score as the player answers.
- Gives a short fact after each answer.
- Shows a themed final result.
- Lets the player restart and ride again.
- Runs fully in the browser with no server or online service required.

## How To Run It

Open `index.html` in a browser.

## Project Files

- `index.html` - the page structure
- `styles.css` - the visual design and responsive layout
- `script.js` - the quiz questions and scoring logic

## How To Customize It

Open `script.js` and edit the `questions` array. Each question has:

- `question` - the text shown to the player
- `answers` - four possible choices, each with `text` and `correct`
- `fact` - the explanation shown after answering
