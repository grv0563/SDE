import { useState } from 'react'
import './App.css'

function App() {
  return (
    <>
      <header className="header">
        <div className="logo">SDE</div>
        <nav className="nav">
          <a href="#features">Features</a>
          <a href="#how-it-works">How it Works</a>
          <a href="#cta" className="nav-cta">Get Started</a>
        </nav>
      </header>

      <main>
        <section id="hero" className="hero-section">
          <h1>Empowering Your Assets to Work for You</h1>
          <p className="subtitle">
            Join the future of autonomous finance where your capital navigates the global markets, driven by intelligent AI agents.
          </p>
          <div className="hero-btns">
            <button className="primary-btn">Join the Waitlist</button>
            <button className="secondary-btn">Learn More</button>
          </div>
        </section>

        <div className="ticks"></div>

        <section id="features" className="features-section">
          <h2>Core Features</h2>
          <div className="features-grid">
            <div className="feature-card">
              <h3>Autonomous Trading</h3>
              <p>Our AI agents execute complex strategies across multiple asset classes 24/7.</p>
            </div>
            <div className="feature-card">
              <h3>Risk Management</h3>
              <p>Advanced algorithms protect your capital with real-time risk assessment and mitigation.</p>
            </div>
            <div className="feature-card">
              <h3>Passive Income</h3>
              <p>Set your financial goals and let the Self Driving Economy handle the rest.</p>
            </div>
            <div className="feature-card">
              <h3>Transparency</h3>
              <p>Full visibility into every transaction and decision made by your autonomous agents.</p>
            </div>
          </div>
        </section>

        <div className="ticks"></div>

        <section id="how-it-works" className="how-it-works-section">
          <h2>How It Works</h2>
          <div className="steps-container">
            <div className="step">
              <div className="step-number">1</div>
              <h4>Connect Your Wallet</h4>
              <p>Securely link your existing financial accounts or crypto wallets.</p>
            </div>
            <div className="step">
              <div className="step-number">2</div>
              <h4>Set Your Strategy</h4>
              <p>Define your risk tolerance and financial objectives with our intuitive interface.</p>
            </div>
            <div className="step">
              <div className="step-number">3</div>
              <h4>Deploy AI Agents</h4>
              <p>Your personal AI agents start working immediately to optimize your portfolio.</p>
            </div>
          </div>
        </section>

        <div className="ticks"></div>

        <section id="cta" className="cta-section">
          <h2>Ready to automate your wealth?</h2>
          <p>Join thousands of early adopters in the Self Driving Economy.</p>
          <button className="primary-btn large">Get Started Now</button>
        </section>
      </main>

      <footer className="footer">
        <p>&copy; 2026 Self Driving Economy. All rights reserved.</p>
        <div className="social-links">
          <a href="#">X.com</a>
          <a href="#">Discord</a>
          <a href="#">GitHub</a>
        </div>
      </footer>
    </>
  )
}

export default App
