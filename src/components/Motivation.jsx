import React, { useState, useEffect } from 'react'
import './Motivation.css'

function Motivation() {
    const [quote, setQuote] = useState(null);
    const [author, setAuthor] = useState("");
    const [loading, setLoading] = useState(false);
    const [likedQuotes, setLikedQuotes] = useState([]);

    useEffect(() => {
        fetchQuote()
        const saved = localStorage.getItem("likedQuotes")
        if (saved) {
            setLikedQuotes(JSON.parse(saved))
        }
    }, []);

    async function fetchQuote() {
        setLoading(true)
        try {
            const response = await fetch("https://api.quotable.io/random")
            const data = await response.json()
            setQuote(data.content)
            setAuthor(data.author)
        } catch (error) {
            setQuote("Believe you can and you're halfway there.")
            setAuthor("Theodore Roosevelt")
        } finally {
            setLoading(false)
        }
    }

    function handleLike() {
        const alreadyLiked = likedQuotes.find(item => item.quote === quote)
        if (alreadyLiked) {
            const newLikedQuotes = likedQuotes.filter(item => item.quote !== quote)
            setLikedQuotes(newLikedQuotes)
            localStorage.setItem("likedQuotes", JSON.stringify(newLikedQuotes))
        } else {
            const newLikedQuotes = [...likedQuotes, { quote, author }]
            setLikedQuotes(newLikedQuotes)
            localStorage.setItem("likedQuotes", JSON.stringify(newLikedQuotes))
        }
    }

    return (
        <div className="container">
            <h1>🌞 Daily Motivation Dashboard</h1>

            {loading ? (
                <p>Loading...</p>
            ) : (
                <div className="quote-box">
                    <p>"{quote}"</p>
                    <p>— {author}</p>
                </div>
            )}

            <button onClick={fetchQuote} disabled={loading}>
                ✨ New Quote
            </button>

            <button onClick={handleLike}>
                {likedQuotes.find(item => item.quote === quote) ? "💔 Unlike" : "❤️ Like"}
            </button>

            <p>Total Liked: {likedQuotes.length}</p>

            {likedQuotes.length > 0 && (
                <div>
                    <h2>❤️ Liked Quotes</h2>
                    {likedQuotes.map((item) => (
                        <div key={item.quote} className="liked-item">
                            <p>"{item.quote}"</p>
                            <p>— {item.author}</p>
                        </div>
                    ))}
                </div>
            )}
        </div>
    )
}

export default Motivation