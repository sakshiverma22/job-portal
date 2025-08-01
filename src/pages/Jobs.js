import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import './Jobs.css';

const Jobs = () => {
  const [jobs, setJobs] = useState([]);
  const [filteredJobs, setFilteredJobs] = useState([]);
  const [filters, setFilters] = useState({
    search: '',
    location: '',
    jobType: '',
    salary: '',
    category: ''
  });
  const [currentPage, setCurrentPage] = useState(1);
  const jobsPerPage = 9;

  // Mock job data (replace with API call)
  const mockJobs = [
    {
      id: 1,
      title: 'Senior React Developer',
      company: 'TechCorp Inc.',
      logo: '🏢',
      location: 'San Francisco, CA',
      salary: '$120k - $160k',
      type: 'Full-time',
      category: 'Technology',
      postedDate: '2024-01-15',
      description: 'We are looking for an experienced React developer to join our team and build amazing user interfaces.',
      requirements: ['React', 'JavaScript', 'TypeScript', 'Node.js']
    },
    {
      id: 2,
      title: 'UX/UI Designer',
      company: 'Design Studio',
      logo: '🎨',
      location: 'Delhi, India',
      salary: '800k - 1.2M INR',
      type: 'Full-time',
      category: 'Design',
      postedDate: '2024-01-14',
      description: 'Join our creative team to design amazing user experiences for web and mobile applications.',
      requirements: ['Figma', 'Adobe Creative Suite', 'Prototyping', 'User Research']
    },
    {
      id: 3,
      title: 'Data Scientist',
      company: 'Analytics Pro',
      logo: '📊',
      location: 'Remote',
      salary: '100k - 140k INR',
      type: 'Remote',
      category: 'Technology',
      postedDate: '2024-01-13',
      description: 'Help us analyze data and provide insights for business decisions using machine learning and statistics.',
      requirements: ['Python', 'SQL', 'Machine Learning', 'Statistics']
    },
    {
      id: 4,
      title: 'Marketing Manager',
      company: 'Growth Co.',
      logo: '📈',
      location: 'Mumbai, India',
      salary: '300k - 500k INR',
      type: 'Full-time',
      category: 'Marketing',
      postedDate: '2024-01-12',
      description: 'Lead our marketing efforts and drive customer acquisition through digital campaigns.',
      requirements: ['Digital Marketing', 'SEO', 'Analytics', 'Content Strategy']
    },
    {
      id: 5,
      title: 'DevOps Engineer',
      company: 'CloudTech',
      logo: '☁️',
      location: 'Hyderabad, India',
      salary: '1.2M - 1.8M INR',
      type: 'Full-time',
      category: 'Technology',
      postedDate: '2024-01-11',
      description: 'Manage our cloud infrastructure and implement CI/CD pipelines for scalable applications.',
      requirements: ['AWS', 'Docker', 'Kubernetes', 'CI/CD']
    },
    {
      id: 6,
      title: 'Product Manager',
      company: 'StartupXYZ',
      logo: '🚀',
      location: 'Seattle, WA',
      salary: '$90k - $130k',
      type: 'Full-time',
      category: 'Management',
      postedDate: '2024-01-10',
      description: 'Drive product strategy and work with cross-functional teams to deliver exceptional products.',
      requirements: ['Product Strategy', 'Agile', 'Analytics', 'Leadership']
    }
  ];

  useEffect(() => {
    // Simulate API call
    setJobs(mockJobs);
    setFilteredJobs(mockJobs);
  }, []);

  useEffect(() => {
    // Filter jobs based on current filters
    let filtered = jobs.filter(job => {
      return (
        job.title.toLowerCase().includes(filters.search.toLowerCase()) ||
        job.company.toLowerCase().includes(filters.search.toLowerCase())
      ) &&
      job.location.toLowerCase().includes(filters.location.toLowerCase()) &&
      (filters.jobType === '' || job.type === filters.jobType) &&
      (filters.category === '' || job.category === filters.category);
    });

    setFilteredJobs(filtered);
    setCurrentPage(1);
  }, [filters, jobs]);

  const handleFilterChange = (key, value) => {
    setFilters(prev => ({
      ...prev,
      [key]: value
    }));
  };

  const clearFilters = () => {
    setFilters({
      search: '',
      location: '',
      jobType: '',
      salary: '',
      category: ''
    });
  };

  // Pagination
  const indexOfLastJob = currentPage * jobsPerPage;
  const indexOfFirstJob = indexOfLastJob - jobsPerPage;
  const currentJobs = filteredJobs.slice(indexOfFirstJob, indexOfLastJob);
  const totalPages = Math.ceil(filteredJobs.length / jobsPerPage);

  const paginate = (pageNumber) => setCurrentPage(pageNumber);

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffTime = Math.abs(now - date);
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    
    if (diffDays === 1) return '1 day ago';
    if (diffDays < 7) return `${diffDays} days ago`;
    if (diffDays < 30) return `${Math.ceil(diffDays / 7)} weeks ago`;
    return date.toLocaleDateString();
  };

  return (
    <div className="jobs-page">
      <div className="container">
        {/* Header */}
        <div className="jobs-header">
          <h1 className="jobs-title">Find Your Perfect Job</h1>
          <p className="jobs-subtitle">
            Discover {filteredJobs.length} job opportunities from top companies
          </p>
        </div>

        {/* Filters */}
        <div className="jobs-filters">
          <div className="filter-row">
            <div className="filter-group">
              <input
                type="text"
                placeholder="Search jobs or companies..."
                value={filters.search}
                onChange={(e) => handleFilterChange('search', e.target.value)}
                className="filter-input"
              />
            </div>
            
            <div className="filter-group">
              <input
                type="text"
                placeholder="Location"
                value={filters.location}
                onChange={(e) => handleFilterChange('location', e.target.value)}
                className="filter-input"
              />
            </div>

            <div className="filter-group">
              <select
                value={filters.jobType}
                onChange={(e) => handleFilterChange('jobType', e.target.value)}
                className="filter-select"
              >
                <option value="">Job Type</option>
                <option value="Full-time">Full-time</option>
                <option value="Part-time">Part-time</option>
                <option value="Remote">Remote</option>
                <option value="Contract">Contract</option>
              </select>
            </div>

            <div className="filter-group">
              <select
                value={filters.category}
                onChange={(e) => handleFilterChange('category', e.target.value)}
                className="filter-select"
              >
                <option value="">Category</option>
                <option value="Technology">Technology</option>
                <option value="Design">Design</option>
                <option value="Marketing">Marketing</option>
                <option value="Management">Management</option>
                <option value="Finance">Finance</option>
              </select>
            </div>

            <button onClick={clearFilters} className="clear-filters-btn">
              Clear Filters
            </button>
          </div>
        </div>

        {/* Results Info */}
        <div className="results-info">
          <span>Showing {indexOfFirstJob + 1}-{Math.min(indexOfLastJob, filteredJobs.length)} of {filteredJobs.length} jobs</span>
        </div>

        {/* Job Listings */}
        <div className="jobs-content">
          {currentJobs.length > 0 ? (
            <div className="jobs-grid">
              {currentJobs.map(job => (
                <div key={job.id} className="job-card">
                  <div className="job-card-header">
                    <div className="company-info">
                      <div className="company-logo">{job.logo}</div>
                      <div>
                        <h3 className="job-title">{job.title}</h3>
                        <p className="company-name">{job.company}</p>
                      </div>
                    </div>
                    <div className="job-meta">
                      <span className="job-type">{job.type}</span>
                      <span className="posted-date">{formatDate(job.postedDate)}</span>
                    </div>
                  </div>

                  <div className="job-details">
                    <div className="job-info">
                      <span className="location">📍 {job.location}</span>
                      <span className="salary">💰 {job.salary}</span>
                    </div>
                    
                    <p className="job-description">{job.description}</p>
                    
                    <div className="job-requirements">
                      {job.requirements.slice(0, 3).map((req, index) => (
                        <span key={index} className="requirement-tag">{req}</span>
                      ))}
                      {job.requirements.length > 3 && (
                        <span className="more-requirements">+{job.requirements.length - 3} more</span>
                      )}
                    </div>
                  </div>

                  <div className="job-actions">
                    <Link to={`/job/${job.id}`} className="btn btn-primary">
                      View Details
                    </Link>
                    <button className="btn btn-outline save-btn">
                      ❤️ Save
                    </button>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="no-jobs">
              <div className="no-jobs-icon">🔍</div>
              <h3>No jobs found</h3>
              <p>Try adjusting your filters or search terms</p>
              <button onClick={clearFilters} className="btn btn-primary">
                Clear All Filters
              </button>
            </div>
          )}

          {/* Pagination */}
          {totalPages > 1 && (
            <div className="pagination">
              <button
                onClick={() => paginate(currentPage - 1)}
                disabled={currentPage === 1}
                className="pagination-btn"
              >
                Previous
              </button>
              
              {[...Array(totalPages)].map((_, index) => (
                <button
                  key={index + 1}
                  onClick={() => paginate(index + 1)}
                  className={`pagination-btn ${currentPage === index + 1 ? 'active' : ''}`}
                >
                  {index + 1}
                </button>
              ))}
              
              <button
                onClick={() => paginate(currentPage + 1)}
                disabled={currentPage === totalPages}
                className="pagination-btn"
              >
                Next
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Jobs;