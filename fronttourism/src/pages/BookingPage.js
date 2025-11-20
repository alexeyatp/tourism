import { addToCart } from "../api/bookingsApi";

export default function BookingPage() {
    const handleSubmit = () => {
        addToCart({
            tour: 2, // Example tour ID
            persons_count: 2,
            start_date: "2025-06-01",
            total_price: 200000
        }).then(() => {
            alert("Booking added to cart!");
        }).catch(err => {
            console.error(err);
            alert("Failed to add booking");
        });
    };

    return (
        <div className="container mt-5">
            <h1>Test Booking</h1>
            <button className="btn btn-primary" onClick={handleSubmit}>Забронировать (Test)</button>
        </div>
    );
}
