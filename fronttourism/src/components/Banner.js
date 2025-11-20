import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Banner() {
    const [query, setQuery] = useState("");
    const navigate = useNavigate();

    const handleSearch = () => {
        if (query.trim()) {
            // Redirect to tours page with search query (future implementation can handle the filter)
            // For now, just navigating to tours page is a good start, or we can pass state
            navigate(`/tours?search=${encodeURIComponent(query)}`);
        }
    };

    const handleKeyPress = (e) => {
        if (e.key === 'Enter') {
            handleSearch();
        }
    };

    return (
        <div className="banner-container">
            <div className="banner-overlay"></div>
            <div className="banner-content">
                <div className="banner-text">
                    <h1 className="banner-title">
                        Откройте для себя
                        <span className="banner-title-highlight"> мир путешествий</span>
                    </h1>
                    <p className="banner-subtitle">
                        Найдите идеальное путешествие своей мечты среди тысяч уникальных туров
                    </p>
                </div>

                <div className="banner-search-box">
                    <div className="search-field">
                        <i className="bi bi-geo-alt search-icon"></i>
                        <input
                            type="text"
                            placeholder="Куда хотите поехать?"
                            className="search-input"
                            value={query}
                            onChange={e => setQuery(e.target.value)}
                            onKeyPress={handleKeyPress}
                        />
                    </div>
                    <button className="search-button" onClick={handleSearch}>
                        <i className="bi bi-search search-button-icon"></i>
                        Найти тур
                    </button>
                </div>
            </div>
        </div>
    );
}
