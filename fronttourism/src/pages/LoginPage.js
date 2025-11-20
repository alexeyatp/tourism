import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { login } from "../api/userApi";

export default function LoginPage() {
    const [credentials, setCredentials] = useState({
        username: "",
        password: ""
    });
    const [error, setError] = useState(null);
    const navigate = useNavigate();

    useEffect(() => {
        localStorage.removeItem("token");
    }, []);

    const handleChange = (e) => {
        setCredentials({
            ...credentials,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const response = await login(credentials);
            const token = response.data.token;
            localStorage.setItem("token", token);
            // Force reload or use context to update auth state
            window.location.href = "/";
        } catch (err) {
            console.error("Login failed", err);
            if (err.response) {
                const errorData = err.response.data;
                let errorMessage = "Login failed: ";
                if (errorData && typeof errorData === 'object') {
                    errorMessage += Object.entries(errorData)
                        .map(([key, value]) => `${key}: ${value}`)
                        .join(", ");
                } else {
                    errorMessage += JSON.stringify(errorData);
                }
                setError(errorMessage);
            } else if (err.request) {
                setError("Network Error: Server is not reachable. Check if backend is running.");
            } else {
                setError("Error: " + err.message);
            }
        }
    };

    return (
        <div className="container mt-5">
            <div className="row justify-content-center">
                <div className="col-md-6 col-lg-4">
                    <div className="card shadow-lg">
                        <div className="card-body p-5">
                            <h2 className="text-center mb-4">Вход</h2>
                            {error && <div className="alert alert-danger">{error}</div>}
                            <form onSubmit={handleSubmit}>
                                <div className="mb-3">
                                    <label className="form-label">Username</label>
                                    <input
                                        type="text"
                                        className="form-control"
                                        name="username"
                                        value={credentials.username}
                                        onChange={handleChange}
                                        required
                                    />
                                </div>
                                <div className="mb-4">
                                    <label className="form-label">Password</label>
                                    <input
                                        type="password"
                                        className="form-control"
                                        name="password"
                                        value={credentials.password}
                                        onChange={handleChange}
                                        required
                                    />
                                </div>
                                <div className="d-grid">
                                    <button type="submit" className="btn btn-primary btn-lg">Войти</button>
                                </div>
                            </form>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
