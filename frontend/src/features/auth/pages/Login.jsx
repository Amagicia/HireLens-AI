
import React, { useState, useEffect } from "react";
import { useNavigate, Link } from "react-router";
import { useAuth } from "../hooks/useAuth";
import "../auth.form.scss";

const Login = () => {
    const { user, loading, handleLogin } = useAuth();
    const navigate = useNavigate();

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [showPassword, setShowPassword] = useState(false);
    const [error, setError] = useState("");

    // useEffect(() => {
    //     if (!loading && user) {
    //         navigate("/", { replace: true });
    //     }
    // }, [user, loading, navigate]);
    useEffect(() => {
        if (!loading && user) {
            navigate("/", { replace: true });
        }
    }, [user, loading, navigate]);

    if (loading || user) {
        return (
            <main className="auth-page">
                <div className="auth-card">
                    <h2>Checking authentication...</h2>
                </div>
            </main>
        );
    }
    const handleSubmit = async (e) => {
        e.preventDefault();
        setError("");

        try {
            await handleLogin({ email, password });
            navigate("/");
        } catch (err) {
            setError(
                err.response?.data?.message || "Login failed. Please try again."
            );
        }
    };

    return (
        <main className="auth-page">
            <div className="auth-card">

                <div className="auth-header">
                    <div className="auth-logo">A</div>
                    <h1>Welcome back</h1>
                    <p>Sign in to continue to your account</p>
                </div>

                <form onSubmit={handleSubmit}>

                    {error && (
                        <div className="auth-error">
                            {error}
                        </div>
                    )}

                    <div className="input-group">
                        <label htmlFor="email">Email address</label>
                        <input
                            type="email"
                            id="email"
                            name="email"
                            placeholder="you@example.com"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            autoComplete="email"
                            required
                        />
                    </div>

                    <div className="input-group">
                        <label htmlFor="password">Password</label>

                        <div className="password-wrapper">
                            <input
                                type={showPassword ? "text" : "password"}
                                id="password"
                                name="password"
                                placeholder="Enter your password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                autoComplete="current-password"
                                required
                            />

                            <button
                                type="button"
                                className="password-toggle"
                                onClick={() => setShowPassword(!showPassword)}
                            >
                                {showPassword ? "Hide" : "Show"}
                            </button>
                        </div>
                    </div>

                    <button
                        type="submit"
                        className="auth-submit"
                        disabled={loading}
                    >
                        {loading ? "Signing in..." : "Sign in"}
                    </button>

                </form>

                <div className="auth-footer">
                    <p>
                        Don't have an account?
                        <Link to="/register"> Create account</Link>
                    </p>
                </div>

            </div>


        </main>
    );
};

export default Login;
