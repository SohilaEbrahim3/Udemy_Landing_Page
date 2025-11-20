import React, { useState } from "react";
import {
  ShoppingCart,
  Globe,
  Search,
  Menu,
  ChevronLeft,
  ChevronRight,
  Star,
} from "lucide-react";
import "./styles.css";

// Dummy Data
const COURSE_CATEGORIES = [
  "Artificial Intelligence (AI)",
  "Python",
  "Microsoft Excel",
  "AI Agents & Agentic AI",
  "Digital Marketing",
  "Amazon AWS",
];

const AI_COURSES = [
  {
    id: 1,
    title: "The AI Engineer Course 2025: Complete AI Engineer Bootcamp",
    instructor: "365 Careers",
    rating: 4.6,
    ratingCount: "10,801 ratings",
    price: "E£349.99",
    badge: "Bestseller",
    image:
      "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=400&h=225&fit=crop",
  },
  {
    id: 2,
    title: "Intro to AI Agents and Agentic AI",
    instructor: "365 Careers",
    rating: 4.4,
    ratingCount: "895 ratings",
    price: "E£349.99",
    badge: "Bestseller",
    image:
      "https://images.unsplash.com/photo-1620712943543-bcc4688e7485?w=400&h=225&fit=crop",
  },
  {
    id: 3,
    title: "Artificial Intelligence (AI) Foundations for Developers",
    instructor: "Rahul Rajat Singh",
    rating: 5.0,
    ratingCount: "21 ratings",
    price: "E£349.99",
    badge: "Highest Rated",
    image:
      "https://images.unsplash.com/photo-1655720828018-edd2daec9349?w=400&h=225&fit=crop",
  },
  {
    id: 4,
    title: "The Complete Guide to AI Powered Salesforce Development",
    instructor: "Matt Gerry",
    rating: 4.8,
    ratingCount: "74 ratings",
    price: "E£349.99",
    badge: "Hot & New",
    image:
      "https://images.unsplash.com/photo-1531746790731-6c087fecd65a?w=400&h=225&fit=crop",
  },
];

const CAREER_SKILLS = [
  {
    id: 1,
    title: "Generative AI",
    studentCount: "14M+",
    image:
      "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=400&h=300&fit=crop",
  },
  {
    id: 2,
    title: "IT Certifications",
    studentCount: "14.4M+",
    image:
      "https://images.unsplash.com/photo-1434030216411-0b793f4b4173?w=400&h=300&fit=crop",
  },
  {
    id: 3,
    title: "Data Science",
    studentCount: "5M+",
    image:
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=400&h=300&fit=crop",
  },
];

const PERSONAL_PLAN_FEATURES = [
  "Learn AI and more",
  "Prep for a certification",
  "Practice with AI coaching",
  "Advance your career",
];

const TRUSTED_COMPANIES = [
  { name: "Volkswagen", logo: "VW" },
  { name: "Samsung", logo: "SAMSUNG" },
  { name: "Cisco", logo: "cisco" },
  { name: "Vimeo", logo: "vimeo" },
  { name: "P&G", logo: "P&G" },
  { name: "Hewlett Packard Enterprise", logo: "HPE" },
  { name: "Citi", logo: "citi" },
  { name: "Ericsson", logo: "ERICSSON" },
];

function App() {
  const [activeCategory, setActiveCategory] = useState(
    "Artificial Intelligence (AI)"
  );
  const [currentSlide, setCurrentSlide] = useState(0);

  return (
    <div className="app">
      {/* Promo Banner */}
      <div className="promo-banner">
        <span>
          <strong>New-learner offer</strong> | Courses from E£259.99. Click
          button to see savings. Ends in 5h 56m 33s.
        </span>
        <button className="promo-button">Click to redeem</button>
      </div>

      {/* Header */}
      <header className="header">
        <div className="header-content">
          <div className="header-left">
            <div className="logo">udemy</div>
            <button className="header-link">Explore</button>
            <div className="search-bar">
              <Search size={20} />
              <input type="text" placeholder="Search for anything" />
            </div>
          </div>
          <div className="header-right">
            <button className="header-link">Plans & Pricing</button>
            <button className="header-link">Udemy Business</button>
            <button className="header-link">Teach on Udemy</button>
            <button className="icon-button">
              <ShoppingCart size={20} />
            </button>
            <button className="btn-outline">Log in</button>
            <button className="btn-primary">Sign up</button>
            <button className="icon-button">
              <Globe size={20} />
            </button>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="hero">
        <div className="hero-content">
          <div className="hero-text">
            <h1>Jump into learning — for less</h1>
            <p>
              If you're new to Udemy, we've got good news: For a limited time,
              courses start at just E£259.99 for new learners!
            </p>
            <button className="btn-primary">Sign up now</button>
          </div>
          <div className="hero-image">
            <img
              src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=600&h=400&fit=crop"
              alt="Learning illustration"
            />
          </div>
        </div>
      </section>

      {/* Career Skills Section */}
      <section className="career-skills">
        <div className="container">
          <h2>Learn essential career and life skills</h2>
          <p className="subtitle">
            Udemy helps you build in-demand skills fast and advance your career
            in a changing job market.
          </p>

          <div className="skills-grid">
            {CAREER_SKILLS.map((skill) => (
              <div key={skill.id} className="skill-card">
                <img src={skill.image} alt={skill.title} />
                <div className="skill-info">
                  <div className="skill-students">
                    <span className="icon">👥</span>
                    <span>{skill.studentCount}</span>
                  </div>
                  <h3>{skill.title}</h3>
                  <div className="skill-arrow">→</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section className="skills-section">
        <div className="container">
          <h2>Skills to transform your career and life</h2>
          <p className="subtitle">
            From critical skills to technical topics, Udemy supports your
            professional development.
          </p>

          {/* Category Tabs */}
          <div className="category-tabs">
            {COURSE_CATEGORIES.map((category) => (
              <button
                key={category}
                className={`tab ${activeCategory === category ? "active" : ""}`}
                onClick={() => setActiveCategory(category)}
              >
                {category}
              </button>
            ))}
          </div>

          {/* Courses Grid */}
          <div className="courses-grid">
            {AI_COURSES.map((course) => (
              <div key={course.id} className="course-card">
                <div className="course-image">
                  <img src={course.image} alt={course.title} />
                  <span className="course-badge">{course.badge}</span>
                </div>
                <div className="course-content">
                  <h3>{course.title}</h3>
                  <p className="instructor">{course.instructor}</p>
                  <div className="course-rating">
                    <span className="rating-number">{course.rating}</span>
                    <div className="stars">
                      {[...Array(5)].map((_, i) => (
                        <Star
                          key={i}
                          size={14}
                          fill={
                            i < Math.floor(course.rating) ? "#b4690e" : "none"
                          }
                          stroke="#b4690e"
                        />
                      ))}
                    </div>
                    <span className="rating-count">({course.ratingCount})</span>
                  </div>
                  <div className="course-price">{course.price}</div>
                </div>
              </div>
            ))}
          </div>

          <button className="link-button">
            Show all Artificial Intelligence (AI) courses →
          </button>
        </div>
      </section>

      {/* Personal Plan Section */}
      <section className="personal-plan">
        <div className="container">
          <div className="plan-content">
            <div className="plan-text">
              <h2>Reimagine your career in the AI era</h2>
              <p>
                Future-proof your skills with Personal Plan. Get access to a
                variety of fresh content from real-world experts.
              </p>

              <div className="plan-features">
                {PERSONAL_PLAN_FEATURES.map((feature, index) => (
                  <div key={index} className="plan-feature">
                    <span className="feature-icon">
                      {index === 0 && "🎯"}
                      {index === 1 && "✓"}
                      {index === 2 && "💬"}
                      {index === 3 && "📈"}
                    </span>
                    <span>{feature}</span>
                  </div>
                ))}
              </div>

              <button className="btn-outline-white">Learn more</button>
              <p className="plan-price">Starting at E£204.00/month</p>
            </div>
            <div className="plan-images">
              <div className="plan-image-grid">
                <div className="plan-visual">
                  <img
                    src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=300&h=400&fit=crop"
                    alt="Professional learning"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Trusted Companies */}
      <section className="trusted-companies">
        <div className="container">
          <p className="trusted-text">
            Trusted by over 17,000 companies and millions of learners around the
            world
          </p>
          <div className="companies-grid">
            {TRUSTED_COMPANIES.map((company, index) => (
              <div key={index} className="company-logo">
                {company.logo}
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

export default App;
