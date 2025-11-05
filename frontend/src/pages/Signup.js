import React, { useState, useContext } from 'react';
import { Link, useNavigate } from "react-router-dom";
import { AuthContext } from '../context/AuthContext';
import { signup } from '../services/auth';
import "../styles/AuthPages.css";

const Signup = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: ''
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [agreeToTerms, setAgreeToTerms] = useState(false);
  
  const { login: authLogin } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!agreeToTerms) {
      setError('Please agree to Terms & Conditions');
      return;
    }

    setLoading(true);
    setError('');

    try {
      const response = await signup(formData);
      authLogin(response.token);
      navigate('/dashboard');
    } catch (err) {
      setError(err.response?.data?.message || 'Signup failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="signup-page">
      <div className="signup-container">
        <h1 className="signup-title">Sign Up</h1>
        
        {error && <div className="error-message">{error}</div>}
        
        <form className="signup-form" onSubmit={handleSubmit}>
          <div className="signup-form-group">
            <label className="signup-label">Name</label>
            <input
              type="text"
              name="name"
              className="signup-input"
              placeholder="Enter your full name"
              value={formData.name}
              onChange={handleChange}
              required
            />
          </div>
          
          <div className="signup-form-group">
            <label className="signup-label">E-mail</label>
            <input
              type="email"
              name="email"
              className="signup-input"
              placeholder="Enter your email"
              value={formData.email}
              onChange={handleChange}
              required
            />
          </div>
          
          <div className="signup-form-group">
            <label className="signup-label">Password</label>
            <input
              type="password"
              name="password"
              className="signup-input"
              placeholder="Create a password"
              value={formData.password}
              onChange={handleChange}
              required
            />
          </div>
          
          <div className="terms-container">
            <input 
              type="checkbox" 
              id="terms" 
              className="terms-checkbox"
              checked={agreeToTerms}
              onChange={(e) => setAgreeToTerms(e.target.checked)}
            />
            <label htmlFor="terms" className="terms-label">
              I read and agree to Terms & Conditions
            </label>
          </div>
          
          <button 
            type="submit" 
            className="signup-button"
            disabled={loading}
          >
            {loading ? 'CREATING ACCOUNT...' : 'CREATE ACCOUNT'}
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
};

export default Signup; // Make sure this default export exists