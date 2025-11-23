import React from 'react';
import './RegisterForm.css';

const RegisterForm = () => {
  return (
    <div className="register-container">
      <div className="register-form-card">
        <div className="logo">
          <img src="./src/img/Logo.png" alt="Chill Logo" /> 
        </div>
        <h2>Daftar</h2>
        <p className="welcome-text">Selamat datang!</p>

        <form>
          <div className="form-group">
            <label htmlFor="username">Username</label>
            <input 
              type="text" 
              id="username" 
              placeholder="Masukkan username" 
            />
          </div>

          <div className="form-group">
            <label htmlFor="password">Kata Sandi</label>
            <div className="password-input-wrapper">
              <input 
                type="password" 
                id="password" 
                placeholder="Masukkan kata sandi" 
              />
              <span className="password-toggle">
                👁️ 
              </span>
            </div>
          </div>

          <div className="form-group">
            <label htmlFor="confirmPassword">Konfirmasi Kata Sandi</label>
            <div className="password-input-wrapper">
              <input 
                type="password" 
                id="confirmPassword" 
                placeholder="Masukkan kata sandi" 
              />
              <span className="password-toggle">
                👁️ 
              </span>
            </div>
          </div>

          <p className="login-link">
            Sudah punya akun? <a href="#">Masuk</a>
          </p>

          <button type="submit" className="register-button">Daftar</button>

          <div className="or-separator">
            <span>Atau</span>
          </div>

          <button type="button" className="google-register-button">
            <img src="path/to/google-logo.svg" alt="Google Logo" className="google-icon" />
            Daftar dengan Google
          </button>
        </form>
      </div>
    </div>
  );
};

export default RegisterForm;