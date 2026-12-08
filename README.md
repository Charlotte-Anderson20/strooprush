StroopRush 🧠

Brain Interference Challenge

StroopRush is a fast-paced cognitive game built with React and JavaScript, inspired by the classic Stroop Effect experiment. Players must identify the actual color of a displayed word rather than read the word itself.

Test your focus, attention, and reaction speed in a 60-second challenge!

🎮 Game Overview

The game challenges players to overcome the natural tendency to read a word instead of identifying its visual color.

Example:

If the word BLUE appears in red text, the correct answer is RED, because the game asks for the color of the text, not the meaning of the word.

The goal is to answer as many questions correctly as possible before the timer reaches zero.

✨ Features

1. Stroop Effect Challenge

Randomly generated word and text-color combinations.

Matching and conflicting color combinations.

Tests attention and cognitive interference.

Clear instructions before starting the game.

2. Timed Gameplay

60-second countdown.

Immediate transition to the next question.

Real-time response tracking.

Automatically ends when the timer reaches zero.

3. Multiple Answer Options

Players can choose between four colors:

🔴 Red

🔵 Blue

🟢 Green

🟡 Yellow

4. Keyboard & Touch Support

Use keyboard shortcuts to answer quickly.

Click or tap the color buttons.

Responsive controls for desktop, tablet, and mobile devices.

Keyboard shortcuts:

Key

Answer

R

Red

B

Blue

G

Green

Y

Yellow

5. Performance Tracking

After each round, players can review their performance:

Metric

Description

Total Score

Number of correct answers

Incorrect Answers

Number of wrong answers

Accuracy

Percentage of correct answers

Average Reaction Time

Average time taken per answer

Fastest Reaction

Quickest correct response

Slowest Reaction

Longest recorded response

Questions Answered

Total questions completed

6. Personal Best

Saves the highest score using browser LocalStorage.

Automatically updates when a new personal best is achieved.

Keeps the personal best after refreshing or reopening the browser.

7. Replay System

Restart the challenge anytime.

Start a fresh 60-second round.

Track your improvement across multiple attempts.

8. Responsive User Interface

Modern, clean, and colorful design.

Soft pastel color palette.

Responsive layouts for different screen sizes.

Clear typography and interactive buttons.

Smooth gameplay experience.

🛠️ Technologies Used

Technology

Purpose

React.js

Component-based user interface

JavaScript (ES6+)

Game logic and interactions

CSS3

Styling, animations, and responsive layout

HTML5

Application structure

LocalStorage

Saving personal best scores

Vite

Development server and build tool

📁 Project Structure

strooprush/
│
├── public/
│   └── favicon.svg
│
├── src/
│   ├── App.jsx
│   ├── App.css
│   └── main.jsx
│
├── index.html
├── package.json
├── package-lock.json
└── README.md

🚀 Getting Started

Follow these instructions to run StroopRush locally.

Prerequisites

Make sure you have installed:

Node.js (LTS recommended)

npm (included with Node.js)

A code editor such as Visual Studio Code

1. Download the Project

Download or clone the StroopRush project and extract the ZIP file.

Open the extracted project folder in Visual Studio Code.

2. Open the Terminal

In Visual Studio Code, open the integrated terminal:

Ctrl + `

Make sure the terminal is inside the project directory.

3. Install Dependencies

Run:

npm install

This installs the required packages defined in package.json.

4. Start the Development Server

Run:

npm run dev

Vite will start the local development server.

Open the URL displayed in your terminal, usually:

http://localhost:5173

You can now play StroopRush in your browser!

📦 Available Commands

Command

Description

npm install

Install project dependencies

npm run dev

Start the local development server

npm run build

Create a production build

npm run preview

Preview the production build locally

Build for Production

To generate an optimized production version:

npm run build

The generated files will be available inside:

dist/

To preview the production build:

npm run preview

🧩 How to Play

Open StroopRush in your browser.

Read the instructions carefully.

Click the Start Challenge button.

Look at the displayed word.

Identify the actual color of the text.

Select the matching color using the buttons or keyboard.

Continue answering as quickly and accurately as possible.

Complete the challenge before the 60-second timer expires.

Review your performance on the results screen.

Play again and try to beat your personal best!

Remember: Always select the color of the text, not the word itself!

💾 Data Storage

StroopRush uses the browser's built-in LocalStorage API to save the player's personal best score.

No database is required.

No account registration is required.

Personal best data is stored locally in the browser.

Clearing browser storage may remove saved records.

🎯 Project Objectives

StroopRush was developed to demonstrate:

React component development.

JavaScript state management.

Event handling and keyboard interactions.

Randomized game logic.

Countdown timers.

High-resolution browser timing using performance.now().

LocalStorage data persistence.

Responsive web design.

The project is intended for entertainment and cognitive-game experimentation. It is not a medical or clinical assessment.

🔮 Future Improvements

Potential features for future versions:

Difficulty selection (Easy, Normal, Hard).

Adaptive difficulty based on player performance.

Global leaderboard with verified game sessions.

Sound effects and background music.

Detailed performance history.

Daily challenges.

Additional color combinations.

More advanced statistics and visualizations.

👨‍💻 Developer

Powered by Codyza

📄 License

This project is available for learning, personal experimentation, and further development. Add an appropriate open-source license file if you intend to distribute it under a specific license.