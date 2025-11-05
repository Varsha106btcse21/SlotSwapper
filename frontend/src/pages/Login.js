import { Link } from "react-router-dom";
import "../styles/AuthPages.css";

export default function Login() {
  return (
    <div className="auth-page">
      <div className="auth-container">
        {/* Left Section - Welcome */}
        <div className="welcome-section">
          <div className="company-logo">SERVICE HIVE</div>
          <div className="welcome-content">
            <h1 className="welcome-title">Welcome to...</h1>
            <p className="welcome-text">
             ServiceHive - Your all-in-one platform for seamless service management 
              and team coordination. Streamline your operations, enhance productivity, 
              and deliver exceptional customer experiences.
            </p>
            <h2 className="login-title">Login</h2>
          </div>
        </div>

        {/* Right Section - Login Form */}
        <div className="login-section">
          <h2 className="login-title">Welcome back!</h2>
          <p className="login-subtitle">Access your ServiceHive dashboard to manage services, coordinate teams, 
            and track performance metrics.</p>
          
          <form className="login-form">
            <div className="form-group">
              <label className="form-label">User Name</label>
              <input
                type="email"
                className="form-input"
                placeholder="Enter your username"
              />
            </div>
            
            <div className="form-group">
              <label className="form-label">Password</label>
              <input
                type="password"
                className="form-input"
                placeholder="Enter your password"
              />
            </div>
            
            <div className="remember-forgot">
              <div className="remember-me">
                <input type="checkbox" id="remember" />
                <label htmlFor="remember">Remember me</label>
              </div>
              <Link to="/forgot-password" className="auth-link">
                Forgot your password?
              </Link>
            </div>
            
            <button type="submit" className="login-button">
              LOGIN
            </button>
          </form>
          
          <div className="auth-links">
            <Link to="/signup" className="auth-link">
              New to ServiceHive? Create Account
            </Link>
          </div>
          
          <p className="footer-text">
            Streamlining service management since 2024
          </p>
        </div>
      </div>
    </div>
  );
}