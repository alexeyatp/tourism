import React from "react";
import { Link } from "react-router-dom";

export default function Poster() {
    return (
        <div className="container">
            <div className="promo-block">
                <div className="promo-image">
                    <img
                        src="https://images.unsplash.com/photo-1436491865332-7a61a109cc05?w=800&h=600&fit=crop"
                        alt="Путешествия"
                    />
                </div>
                <div className="promo-text">
                    <h2 className="promo-block-title">Приближаются большие скидки!</h2>
                    <p className="promo-block-description">
                        Совсем скоро стартует наша грандиозная распродажа. Скидки до 50% на самые популярные туры
                        и направления. Подписывайтесь на рассылку, чтобы узнать первыми о начале акции и успеть
                        забронировать тур мечты по выгодной цене!
                    </p>
                    <Link to="/tours" className="promo-block-button">
                        Узнать больше
                    </Link>
                </div>
            </div>
        </div>
    );
}
