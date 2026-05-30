# Paris Travel Guide

A simple multi-page React website that introduces top attractions in Paris and provides travel package and booking information.

## Project Overview

This application is built with React and React Router. It includes:

- A landing page with an introduction to Paris.
- A places page showing popular attractions with images.
- A packages page with travel package options and pricing.
- A contact page with a booking form.

## Tech Stack

- React
- React Router
- CSS (custom styling)
- Create React App

## Pages and Routes

- / : Home
- /places : Popular places in Paris
- /packages : Travel packages
- /contact : Contact and booking form

## Project Structure

```text
src/
	components/
		Navbar.js
		Footer.js
		PageHeader.js
	pages/
		Home.js
		Places.js
		Packages.js
		Contact.js
	assets/
	App.js
	index.js
	style.css
```

## Getting Started

### 1. Install dependencies

```bash
npm install
```

### 2. Start development server

```bash
npm start
```

Open http://localhost:3000 in your browser.

## Available Scripts

```bash
npm start    # Run app in development mode
npm test     # Run test watcher
npm run build # Create production build
npm run eject # Eject CRA config (one-way)
```

## Notes

- Images are stored in src/assets and imported into page components.
- Navigation is handled by React Router.
- Styling is defined in src/style.css.

## Future Improvements

- Add language switch (English/French/Arabic).
- Integrate a backend for real booking submissions.
- Add search/filter on places and packages.
