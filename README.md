# Miette
Miette is a recipe discovery application built with React. It allows users to explore recipes from different food cultures, view ingredients and cooking instructions, and save their favorite recipes for later.

The application features a magazine-inspired design and is built to work on both desktop and mobile devices.

Miette also includes an AI-powered food assistant designed to help users discover meal ideas, find recipes and get cooking inspiration through a conversational chat interface.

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
Google Gemini API (@google/genai)
dotenv
CORS
## Features

Home page with a magazine-inspired design
Discover recipes from different food cultures
Browse recipes and view detailed cooking instructions
Save and remove favorite recipes
AI-powered food assistant for recipe ideas and cooking inspiration
Conversational chat interface in Finnish
## Installation

Clone the repository:


bash
git clone https://github.com/iidamari/miette.git
Navigate to the project folder:


bash
cd miette
Install frontend dependencies:


bash
npm install
Start the frontend development server:


bash
npm run dev
## Backend Setup

Navigate to the backend folder:


bash
cd server
Install backend dependencies:


bash
npm install
Create a .env file inside the server folder and add your Gemini API key:


env
GEMINI_API_KEY=your_api_key_here
Start the backend:


bash
npm start
The backend runs by default at:

http://localhost:3001

The frontend runs at the local address shown in your terminal.

## Building for Production

To create an optimized production build, run:


bash
npm run build
To preview the production build locally:


bash
npm run preview
## API

Miette uses TheMealDB API to fetch recipe data.

The application uses the Fetch API with async/await to retrieve recipes and their details.

Favorite recipes are saved in the browser's localStorage.

The AI assistant uses Google's Gemini API through a separate Node.js and Express backend.

## Project Status

Miette is an ongoing development project. The frontend and AI chat interface have been implemented, and the backend structure is in place. The Gemini API connection and frontend-backend integration are still being tested.