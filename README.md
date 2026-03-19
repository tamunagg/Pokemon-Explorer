# Pokemon Explorer - Assignment

Build a Pokemon Explorer web application using React and the PokeAPI.

---

## What You Will Learn

By completing this assignment, you will practice:

| Skill | What It Means |
|-------|---------------|
| **API Integration** | Fetching data from external servers |
| **Data Normalization** | Cleaning up messy data into a nice format |
| **Caching** | Saving data temporarily so you don't fetch it again |
| **Error Handling** | Showing friendly messages when something goes wrong |
| **React Hooks** | Using useState, useEffect, and custom hooks |
| **Component Design** | Building reusable pieces of UI |
| **CSS Styling** | Making things look good on all screen sizes |

---

## Before You Start

### What You Need to Know

- Basic React (components, props, state)
- JavaScript (async/await, arrays, objects)
- CSS basics
- How to use Git (commits, branches, merge requests)

### Helpful Resources

- [React Documentation](https://react.dev/)
- [PokeAPI Documentation](https://pokeapi.co/docs/v2)
- [MDN Web Docs](https://developer.mozilla.org/)

---

## Getting Started

### Step 1: Install Dependencies

Open your terminal in the project folder and run:

```bash
npm install
```

This downloads all the packages the project needs.

### Step 2: Start the Development Server

```bash
npm start
```

This opens the app in your browser at `http://localhost:3000`.  
The page will reload automatically when you save changes.

### Step 3: Look at the Working Example

Before you start coding, see what you're building:

1. Open `example/build/index.html` in your browser
2. Look at the screenshots in the `example/` folder
3. Play around with the example to understand all features

---

## Git Workflow (Important!)

You must follow this workflow for your submissions.

### Rules

1. **Each Task = One Merge Request (MR)**
2. **Each Checklist Item = One Commit**
3. **Commit names must match the checklist item**

### Example

Let's say you're working on **Task 1.1: Caching System**.

You would create a branch called `task-1.1-caching-system` and make these commits:

```
git checkout -b task-1.1-caching-system

# After implementing cache storage:
git add .
git commit -m "Initialize cache storage using Map"

# After implementing generateKey:
git add .
git commit -m "Implement generateKey(url, params)"

# After implementing get:
git add .
git commit -m "Implement get(key)"

# Continue for each checklist item...

# When done with all items, push and create merge request:
git push origin task-1.1-caching-system
```

Then create a Merge Request titled "Task 1.1: Caching System".

### Branch Naming

| Task | Branch Name |
|------|-------------|
| Task 1.1 | `task-1.1-caching-system` |
| Task 1.2 | `task-1.2-api-service` |
| Task 2.1 | `task-2.1-pokemon-list-hook` |
| ... | ... |

---

## Understanding the Project Structure

Here's what each folder does:

```
src/
  api/                  # Talks to the internet (API calls)
    cache.js            # Saves data so we don't fetch twice
    pokemonApi.js       # Functions to get Pokemon data
  
  utils/                # Helper functions
    normalizers.js      # Cleans up messy API data
  
  hooks/                # Custom React hooks
    usePokemon.js       # Hooks for fetching Pokemon
  
  components/
    common/             # Reusable building blocks
      Button.js         # A button you can use anywhere
      Card.js           # A card container
      Loading.js        # Loading spinners
      ...
    
    pokemon/            # Pokemon-specific components
      PokemonCard.js    # Shows one Pokemon in the grid
      PokemonList.js    # The grid of all Pokemon
      PokemonDetail.js  # The popup with full details
  
  App.js                # The main app that puts everything together
  App.css               # Styles for the main app
```

---

## The API (Where the Data Comes From)

We get Pokemon data from **PokeAPI** - a free Pokemon database.

### Endpoints You'll Use

| What You Want | URL | Example |
|---------------|-----|---------|
| List of Pokemon | `/pokemon?limit=20&offset=0` | First 20 Pokemon |
| One Pokemon's details | `/pokemon/25` | Pikachu's data |
| Pokemon description | `/pokemon-species/25` | Pikachu's flavor text |

### What the API Returns (Example)

When you fetch `/pokemon/25`, you get something like this:

```json
{
  "id": 25,
  "name": "pikachu",
  "height": 4,
  "weight": 60,
  "types": [
    { 
      "slot": 1, 
      "type": { "name": "electric" } 
    }
  ],
  "stats": [
    { 
      "base_stat": 35, 
      "stat": { "name": "hp" } 
    }
  ],
  "sprites": {
    "front_default": "https://raw.githubusercontent.com/.../25.png"
  }
}
```

Notice how the data is **nested** (objects inside objects). Your job is to make this easier to use!

---

## Task Checklist

Complete these tasks in order. Each checkbox is one commit.

---

### Phase 1: Core Infrastructure

These are the foundation - everything else depends on them.

---

#### Task 1.1: Caching System
**File:** `src/api/cache.js`  
**Branch:** `task-1.1-caching-system`

The cache saves API responses so we don't keep asking the server for the same data.

- [ ] Initialize cache storage using Map
- [ ] Implement generateKey(url, params) - create unique cache keys
- [ ] Implement get(key) - return cached data if not expired
- [ ] Implement set(key, data, ttl) - store data with expiration time
- [ ] Implement has(key) - check if valid entry exists
- [ ] Implement clear(key) - clear one or all entries
- [ ] Implement getStats() - return cache statistics

**Hint:** Look up JavaScript `Map` and `Date.now()`.

---

#### Task 1.2: API Service
**File:** `src/api/pokemonApi.js`  
**Branch:** `task-1.2-api-service`

This file handles all communication with the PokeAPI server.

- [ ] Implement fetchWithTimeout() - stop waiting if server is too slow
- [ ] Implement cachedFetch() - check cache before making request
- [ ] Implement getPokemonList() - get list of Pokemon with pagination
- [ ] Implement getPokemonDetail() - get one Pokemon's full data
- [ ] Implement getPokemonSpecies() - get description and extra info
- [ ] Implement getBatchPokemonDetails() - get many Pokemon at once

**Hint:** Look up `fetch()`, `AbortController`, and `Promise.allSettled()`.

---

#### Task 1.3: Data Normalization
**File:** `src/utils/normalizers.js`  
**Branch:** `task-1.3-data-normalization`

The API returns messy, nested data. These functions clean it up.

- [ ] Implement safeGet(obj, path, default) - safely access nested properties
- [ ] Implement capitalize(str) - make first letter uppercase
- [ ] Implement formatPokemonName(name) - turn "mr-mime" into "Mr Mime"
- [ ] Implement normalizePokemonListItem() - clean up list item data
- [ ] Implement normalizePokemonDetail() - clean up detail data
- [ ] Implement normalizePokemonSpecies() - clean up species data

**Hint:** The "safe" in safeGet means it won't crash if something is missing.

---

### Phase 2: React Hooks

Hooks are functions that manage data fetching and state.

---

#### Task 2.1: Pokemon List Hook
**File:** `src/hooks/usePokemon.js` - the `usePokemonList` function  
**Branch:** `task-2.1-pokemon-list-hook`

This hook fetches the list of Pokemon for the main grid.

- [ ] Fetch initial page when component mounts
- [ ] Normalize the list items using your normalizer functions
- [ ] Track loading state (true while fetching)
- [ ] Track error state (message if something went wrong)
- [ ] Track hasMore state (are there more Pokemon to load?)
- [ ] Implement loadMore() - fetch the next page
- [ ] Implement refresh() - start over from the beginning

**Hint:** Look up `useEffect`, `useCallback`, and `useState`.

---

#### Task 2.2: Pokemon Detail Hook
**File:** `src/hooks/usePokemon.js` - the `usePokemonDetail` function  
**Branch:** `task-2.2-pokemon-detail-hook`

This hook fetches detailed info for one Pokemon.

- [ ] Fetch Pokemon detail when ID changes
- [ ] Fetch species data at the same time (parallel)
- [ ] Normalize both responses
- [ ] Handle when user clicks different Pokemon quickly (race condition)
- [ ] Implement retry() - try fetching again after an error

**Hint:** Use `Promise.allSettled()` to fetch both at once.

---

#### Task 2.3: Search Hook
**File:** `src/hooks/usePokemon.js` - the `usePokemonSearch` function  
**Branch:** `task-2.3-search-hook`

This hook handles searching for Pokemon.

- [ ] Accept the list of already-loaded Pokemon
- [ ] Filter the list for names that include the search term
- [ ] If nothing found, try fetching from the API
- [ ] Return array of matching results

**Hint:** Use `string.includes()` for partial matching.

---

### Phase 3: Common Components

These are reusable building blocks used throughout the app.

---

#### Task 3.1: Basic Components
**Branch:** `task-3.1-basic-components`

- [ ] `Card.js` - Box that can be clicked (look at props in the file)
- [ ] `Button.js` - Clickable button with different styles
- [ ] `Loading.js` - Spinning indicator while data loads
- [ ] `ErrorMessage.js` - Red box showing what went wrong

**Hint:** Each file has comments explaining what props to use.

---

#### Task 3.2: Input Components
**Branch:** `task-3.2-input-components`

- [ ] `SearchInput.js` - Text field with search icon and clear button
- [ ] `SettingsMenu.js` - Gear icon that opens a dropdown menu

**Hint:** Handle keyboard events (Enter to search, Escape to clear).

---

#### Task 3.3: Display Components
**Branch:** `task-3.3-display-components`

- [ ] `TypeBadge.js` - Colored pill showing Pokemon type (Fire, Water, etc.)
- [ ] `StatBar.js` - Bar showing how strong a stat is
- [ ] `Modal.js` - Popup overlay that covers the screen

**Hint:** Modal should close when pressing Escape or clicking outside.

---

### Phase 4: Pokemon Components

These components are specific to displaying Pokemon.

---

#### Task 4.1: Pokemon Card
**File:** `src/components/pokemon/PokemonCard.js`  
**Branch:** `task-4.1-pokemon-card`

A card showing one Pokemon in the grid.

- [ ] Show the Pokemon's image
- [ ] Show a placeholder if image fails to load
- [ ] Display Pokemon ID as #001, #025, etc.
- [ ] Display Pokemon name
- [ ] Show type badges
- [ ] Make background color match the Pokemon's type
- [ ] Make it clickable

---

#### Task 4.2: Pokemon List
**File:** `src/components/pokemon/PokemonList.js`  
**Branch:** `task-4.2-pokemon-list`

The grid showing all Pokemon cards.

- [ ] Display cards in a responsive grid
- [ ] Show loading spinner when fetching
- [ ] Show error message if fetch failed
- [ ] Show "no Pokemon found" if list is empty
- [ ] Load more Pokemon when user scrolls to bottom

**Hint:** Look up `IntersectionObserver` for infinite scroll.

---

#### Task 4.3: Pokemon Detail
**File:** `src/components/pokemon/PokemonDetail.js`  
**Branch:** `task-4.3-pokemon-detail`

The popup showing all information about one Pokemon.

- [ ] Two columns: image on left, info on right
- [ ] Show Pokemon image with shiny toggle button
- [ ] Display name, ID, types
- [ ] Show height, weight, base experience
- [ ] Show description (from species data)
- [ ] Show all stats with progress bars
- [ ] List abilities
- [ ] Show some moves
- [ ] Add "Legendary" or "Mythical" badge if applicable

---

### Phase 5: App Integration

Put everything together in the main app.

---

#### Task 5.1: Main App
**File:** `src/App.js`  
**Branch:** `task-5.1-main-app`

- [ ] Connect Pokemon list to the grid
- [ ] Open modal when clicking a Pokemon card
- [ ] Add search bar that filters Pokemon
- [ ] Add previous/next buttons in modal
- [ ] Add settings menu with cache options

---

#### Task 5.2: Styling
**Files:** `src/App.css` and all component `.css` files  
**Branch:** `task-5.2-styling`

- [ ] Style the header with gradient background
- [ ] Make the grid responsive (fewer columns on mobile)
- [ ] Add smooth animations
- [ ] Test on different screen sizes

---

## Tips for Success

1. **Look at the example first** - Understand what you're building
2. **Read the existing code** - Comments explain what each part does
3. **Start with Task 1.1** - Everything else needs the cache
4. **Use console.log a lot** - Print data to see what you're working with
5. **Google is your friend** - Look up functions you don't know
6. **Test as you go** - Don't write 100 lines before checking if it works
7. **Ask for hints, not answers** - You learn more by figuring it out

---

## Common Mistakes to Avoid

| Mistake | What to Do Instead |
|---------|---------------------|
| Trying to access `data.types[0].type.name` without checking if it exists | Use `safeGet()` function |
| Forgetting to handle loading state | Always show something while fetching |
| Not catching errors in async functions | Wrap in try/catch |
| Making too many API requests | Use your cache! |
| Writing all code at once | Make small changes, test, commit |

---

## How You'll Be Graded

| What | Points |
|------|--------|
| API calls work correctly with caching | 15 |
| Data is properly normalized | 15 |
| Loading and error states work | 10 |
| Infinite scroll works smoothly | 10 |
| Search finds partial matches | 10 |
| Modal shows Pokemon details | 10 |
| Can navigate between Pokemon in modal | 5 |
| Looks good on mobile | 10 |
| Code is clean and organized | 15 |
| **Total** | **100** |

---

## When You're Done

1. Make sure `npm start` runs without errors
2. Test all features in your browser
3. Compare your app with the example
4. Make sure all merge requests are complete
5. Submit your repository

---

**Good luck! You've got this!**
