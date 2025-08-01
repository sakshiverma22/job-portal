import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import './Home.css';

const Home = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [location, setLocation] = useState('');

  const handleSearch = (e) => {
    e.preventDefault();
    // Handle search logic here
    console.log('Searching for:', searchTerm, 'in', location);
  };

  const featuredJobs = [
    {
      id: 1,
      title: 'Senior React Developer',
      company: 'TechCorp Inc.',
      location: 'Delhi, India',
      salary: '120k - 160k INR',
      type: 'Full-time',
      description: 'We are looking for an experienced React developer to join our team...'
    },
    {
      id: 2,
      title: 'UX/UI Designer',
      company: 'Design Studio',
      location: 'Bnagaluru, India',
      salary: '800k - 1.2M INR',
      type: 'Full-time',
      description: 'Join our creative team to design amazing user experiences...'
    },
    {
      id: 3,
      title: 'Data Scientist',
      company: 'Analytics Pro',
      location: 'Remote',
      salary: '100k - 140k INR',
      type: 'Remote',
      description: 'Help us analyze data and provide insights for business decisions...'
    }
  ];

  const categories = [
    { name: 'Technology', count: '1,234 jobs', icon: '💻' },
    { name: 'Design', count: '856 jobs', icon: '🎨' },
    { name: 'Marketing', count: '642 jobs', icon: '📈' },
    { name: 'Finance', count: '789 jobs', icon: '💰' },
    { name: 'Healthcare', count: '432 jobs', icon: '🏥' },
    { name: 'Education', count: '321 jobs', icon: '📚' }
  ];

  return (
    <div className="home">
      {/* Hero Section */}
      <section className="hero">
        <div className="container">
          <div className="hero-content">
            <h1 className="hero-title">
              Find Your Dream Job
              <span className="gradient-text"> Today</span>
            </h1>
            <p className="hero-subtitle">
              Discover thousands of job opportunities from top companies worldwide.
              Your next career move starts here.
            </p>
            
            <form className="search-form" onSubmit={handleSearch}>
              <div className="search-inputs">
                <div className="input-group">
                  <span className="input-icon">🔍</span>
                  <input
                    type="text"
                    placeholder="Job title, keywords, or company"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="search-input"
                  />
                </div>
                <div className="input-group">
                  <span className="input-icon">📍</span>
                  <input
                    type="text"
                    placeholder="Location"
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                    className="search-input"
                  />
                </div>
                <button type="submit" className="search-btn">
                  Search Jobs
                </button>
              </div>
            </form>

            <div className="hero-stats">
              <div className="stat">
                <span className="stat-number">50K+</span>
                <span className="stat-label">Active Jobs</span>
              </div>
              <div className="stat">
                <span className="stat-number">25K+</span>
                <span className="stat-label">Companies</span>
              </div>
              <div className="stat">
                <span className="stat-number">100K+</span>
                <span className="stat-label">Job Seekers</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Job Categories */}
      <section className="categories">
        <div className="container">
          <h2 className="section-title">Browse by Category</h2>
          <div className="categories-grid">
            {categories.map((category, index) => (
              <div key={index} className="category-card">
                <div className="category-icon">{category.icon}</div>
                <h3 className="category-name">{category.name}</h3>
                <p className="category-count">{category.count}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Jobs */}
      <section className="featured-jobs">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">Featured Jobs</h2>
            <Link to="/jobs" className="btn btn-outline">View All Jobs</Link>
          </div>
          
          <div className="jobs-grid">
            {featuredJobs.map((job) => (
              <div key={job.id} className="job-card">
                <div className="job-header">
                  <h3 className="job-title">{job.title}</h3>
                  <span className="job-type">{job.type}</span>
                </div>
                <div className="job-company">{job.company}</div>
                <div className="job-location">📍 {job.location}</div>
                <div className="job-salary">💰 {job.salary}</div>
                <p className="job-description">{job.description}</p>
                <div className="job-actions">
                  <Link to={`/job/${job.id}`} className="btn btn-primary">
                    View Details
                  </Link>
                  <button className="btn btn-secondary">Save Job</button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How it Works */}
      <section className="how-it-works">
        <div className="container">
          <h2 className="section-title">How It Works</h2>
          <div className="steps-grid">
            <div className="step">
              <div className="step-icon">🔍</div>
              <h3 className="step-title">Search Jobs</h3>
              <p className="step-description">
                Browse thousands of job listings or search for specific positions
              </p>
            </div>
            <div className="step">
              <div className="step-icon">📄</div>
              <h3 className="step-title">Apply Easily</h3>
              <p className="step-description">
                Submit your application with just a few clicks
              </p>
            </div>
            <div className="step">
              <div className="step-icon">🎯</div>
              <h3 className="step-title">Get Hired</h3>
              <p className="step-description">
                Connect with employers and land your dream job
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta">
        <div className="container">
          <div className="cta-content">
            <h2 className="cta-title">Ready to Start Your Career Journey?</h2>
            <p className="cta-description">
              Join thousands of professionals who have found their dream jobs through our platform
            </p>
            <div className="cta-buttons">
              <Link to="/register" className="btn btn-primary">Get Started</Link>
              <Link to="/jobs" className="btn btn-secondary">Browse Jobs</Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;