import { Link } from "react-router-dom";
import "../styles/AuthPages.css";

export default function Signup() {
  return (
    <div className="signup-page">
      <div className="signup-container">
        <h1 className="signup-title">Sign Up</h1>
        
        <form className="signup-form">
          <div className="signup-form-group">
            <input
              type="text"
              className="signup-input"
              placeholder="Enter your full name"
            />
          </div>
          
          <div className="signup-form-group">
            <input
              type="email"
              className="signup-input"
              placeholder="Enter your email"
            />
          </div>
          
          <div className="signup-form-group">
            <input
              type="password"
              className="signup-input"
              placeholder="Create a password"
            />
          </div>
          
          <div className="terms-container">
            <input 
              type="checkbox" 
              id="terms" 
              className="terms-checkbox"
            />
            <label htmlFor="terms" className="terms-label">
              I read and agree to Terms & Conditions
            </label>
          </div>
          
          <button type="submit" className="signup-button">
            CREATE ACCOUNT
          </button>
        </form>
        
        <div className="login-redirect">
          Already have an account?
          <Link to="/login" className="login-link">Sign in</Link>
        </div>
        
        <div className="vectorstock-footer">
          <a 
            href="https://www.vectorstock.com/royalty-free-vector/23745262" 
            target="_blank" 
            rel="noopener noreferrer"
            className="vectorstock-link"
          >
            VectorStock    VectorStock.com/23745262
          </a>
        </div>
      </div>
    </div>
  );
}