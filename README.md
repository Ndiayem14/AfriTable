# AfriTable: African Recipe Cookbook App

## Project Concept

See [concept.md](concept.md).

## Vision

AfriTable helps people discover and cook African dishes. Users explore recipes country by country, adjust serving sizes, find ingredient swaps when something is hard to find, and learn about the cuisines through a Culinary Passport and a guess-the-country quiz.

## Scope

A front-end web app with no backend. It includes recipe browsing by country, a detailed recipe page with serving-size scaling and ingredient substitutions, search and filtering, favorites, a Culinary Passport that tracks countries cooked from, and a "Guess the Country" quiz. Recipe data is stored in JSON files, and user progress is saved in the browser.

## Prerequisites

- [Node.js](https://nodejs.org/) 18 or newer (includes npm)
- A modern web browser

## How to Run

```
npm install
npm run dev       # start the app at http://localhost:5173
npm test          # run the unit tests
npm run build     # create a production build in dist/
```

## Requirements

See [requirements.md](requirements.md).

## Design

See [design.md](design.md).

## Project Structure

```
src/
  data/        recipes.json, countries.json, substitutions.json
  services/    dataService.js (only reader of the JSON), storageService.js, quizApi.js, chatApi.js
api/            chat.js (serverless function that calls Claude)
  lib/         logic.js (scaling, filtering, quiz question builder) + tests
  hooks/       useRecipes, useFilters, useServingScale, useQuiz
  context/     FavoritesContext, PassportContext
  components/  reusable UI pieces
  pages/       Browse, RecipeDetail, Search, Favorites, Passport, Quiz, NotFound
```

## AI Cooking Assistant (Claude)

The "Ask AI" page and the chat box on each recipe page let users ask cooking questions. The browser calls our own serverless function (`api/chat.js`), which calls the Anthropic API. The API key is stored only on the server as an environment variable and is never sent to the browser. If the key is missing or the service is down, the chat shows a friendly message and the rest of the app keeps working.

Local setup: copy `.env.example` to `.env.local`, put your key in `ANTHROPIC_API_KEY`, and run `npm run dev`. On Vercel: Project, Settings, Environment Variables, add `ANTHROPIC_API_KEY` (and optionally `ANTHROPIC_MODEL`), then redeploy.

## Adding Photos

Recipe photos are optional. Put a JPG named after the recipe id in `public/images/recipes/` (see the `README.txt` there for the full list), for example `public/images/recipes/ng-jollof-rice.jpg`. Any recipe without a photo shows an illustrated plate. A round hero photo can go at `public/images/hero.jpg`.

## Deploying (Vercel)

Import the GitHub repo at vercel.com. Vercel detects Vite: build command `npm run build`, output folder `dist`. If the app is inside a subfolder of the repo, set that folder as the Root Directory.

## Built With

- [React](https://react.dev/): UI library
- [Vite](https://vitejs.dev/): build tool and dev server
- [React Router](https://reactrouter.com/): page navigation
- [Vitest](https://vitest.dev/): unit testing
- [flag-icons](https://github.com/lipis/flag-icons): country flag images (MIT)
- [React Icons](https://react-icons.github.io/react-icons/): interface icons
- [Anthropic Claude API](https://docs.anthropic.com/): AI cooking assistant
- [Vercel](https://vercel.com/): hosting and serverless function
- [REST Countries API](https://restcountries.com/): optional quiz fun facts (the app works without it)
- Visual Studio Code

## Author

- Mustafa: [GitHub profile](https://github.com/Ndiayem14)

## Acknowledgments

- Recipes are simplified home-cooking versions of traditional dishes.
- Course instructors and classmates for feedback on the concept and design.
