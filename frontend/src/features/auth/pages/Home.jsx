
import React from "react";
import { Link } from "react-router";
import { useAuth } from "../hooks/useAuth";
import "../auth.form.scss";

function Home() {
  const { user, loading, handleLogout } = useAuth();

  const onLogout = async () => {
    try {
      await handleLogout();
    } catch (error) {
      console.error(error);
    }
  };

  if (loading) {
    return <main className="auth-page"><p>Loading...</p></main>;
  }

  return (
    <main className="home-page">
      <nav className="home-nav">
        <Link to="/" className="home-logo">AuthFlow</Link>

        <div className="home-nav-actions">
          {user ? (
            <button className="auth-button secondary" onClick={onLogout}>
              Logout
            </button>
          ) : (
            <>
              <Link to="/login" className="nav-link">Login</Link>
              <Link to="/register" className="auth-button">
                Get Started
              </Link>
            </>
          )}
        </div>
      </nav>

      <section className="home-hero">
        <span className="hero-tag">WELCOME TO AUTHFLOW</span>

        <h1>
          Your authentication,
          <br />
          <span>simplified.</span>
        </h1>

        <p>
          A secure and simple authentication experience.
          Sign in to access your account or create one today.
        </p>

        {user ? (
          <div className="welcome-card">
            <div className="avatar">
              {(user.username || user.name || "U").charAt(0).toUpperCase()}
            </div>
            <h2>Welcome back!</h2>
            <p>{user.username || user.name || user.email}</p>
            <span className="user-status">You're signed in</span>
          </div>
        ) : (
          <div className="hero-actions">
            <Link to="/register" className="auth-button">
              Create Account →
            </Link>
            <Link to="/login" className="hero-secondary">
              Already have an account? Sign in
            </Link>
          </div>
        )}
      </section>

      <footer className="home-footer">
        © {new Date().getFullYear()} AuthFlow. Built with React.
      </footer>
    </main>
  );
}

export default Home;
