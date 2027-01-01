## Miette

Miette is a recipe discovery application built with React. It allows users to explore recipes from different food cultures, view ingredients and cooking instructions, and save their favorite recipes for later.

The application has a magazine-inspired design and works on both desktop and mobile devices.

Miette also includes an AI-powered food assistant for discovering meal ideas, recipes and cooking inspiration.

## Technologies

## Frontend

React
Vite
React Router
Bootstrap
Lucide React
TheMealDB API
localStorage

## Backend

Node.js
Express
Google Gemini API
dotenv
CORS

## Features

Magazine-inspired home page
Discover recipes from different food cultures
View ingredients and cooking instructions
Save favorite recipes
AI-powered food assistant
Finnish-language chat interface

## Installation

Clone the repository:


bash
git clone https://github.com/iidamari/miette.git
Install frontend dependencies:


bash
npm install
Start the frontend:


bash
npm run dev

## Backend Setup

Navigate to the backend folder:


bash
cd server
Install dependencies:


bash
npm install
Create a .env file in the server folder:


env
GEMINI_API_KEY=your_api_key_here
Start the backend:


bash
npm start
The backend runs at http://localhost:3001.

## Building for Production


bash
npm run build

bash
npm run preview

## API

Miette uses TheMealDB API to fetch recipe data.

Favorite recipes are saved in the browser's localStorage.

The AI assistant uses Google's Gemini API through a separate Node.js and Express backend.

## Author

Iida Kokkoniemi

## Project Status

Miette is an ongoing development project. The AI chat (React, Express, Google Gemini API) works locally. I have also built a command-line prototype of an agent that uses tools to search for recipes (`server/apuri.mjs`). Next steps are connecting the agent to the chat and deploying the backend.