# 🌞 Daily Motivation Dashboard

A React app that fetches and displays random motivational quotes with a like system.

## 🚀 Features
- Fetches a random quote from API on load
- New Quote button to fetch another quote
- Like / Unlike quotes
- Liked quotes persist using localStorage
- Fallback quotes if API fails
- Shows total liked quotes count

## ⚙️ How It Works

### On App Load
- useEffect runs once (empty [])
- Fetches a random quote from the API
- Loads saved liked quotes from localStorage

### New Quote Button
- Calls fetchQuote() again
- Fetches a new random quote from the API
- Button is disabled while fetching to prevent spam

### Like / Unlike Button
- find() checks if quote is already liked
- If not liked → adds quote to likedQuotes array → saves to localStorage
- If already liked → removes quote using filter() → saves to localStorage
- Button switches between ❤️ Like and 💔 Unlike automatically

### localStorage
- Liked quotes are saved as a string using JSON.stringify
- Loaded back as an array using JSON.parse
- Survives page refresh!!

### Error Handling
- If API fails → catch block shows a hardcoded fallback quote
- finally block always sets loading to false

## 🛠️ Tech Stack
- React
- Vite
- CSS

## 📦 How to Run
npm install
npm run dev

## 🔗 API Used
https://api.quotable.io/random
