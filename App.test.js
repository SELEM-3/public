:root {
  --primary: #6C63FF;
  --primary-hover: #5a52e0;

  --secondary: #00C9A7;
  --secondary-hover: #00b394;

  --dark: #1A1A2E;
  --text: #2D2D2D;

  --light: #F5F7FF;
  --white: #FFFFFF;

  --bg-main: var(--white);
  --bg-card: var(--white);

  --text-heading: var(--dark);
  --text-body: var(--text);

  --btn-primary-bg: var(--primary);
  --btn-primary-text: var(--white);

  --btn-secondary-bg: var(--secondary);
  --btn-secondary-text: var(--white);
}

body {
  margin: 0;
  font-family: 'Inter', -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif;
  background-color: var(--bg-main);
  color: var(--text-body);
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
}

h1,
h2,
h3,
h4,
h5,
h6 {
  color: var(--text-heading);
  margin: 0;
}

/* Hero Section */
.hero-section {
  text-align: center;
  padding: 6rem 2rem;
  background: linear-gradient(135deg, rgba(108, 99, 255, 0.05) 0%, rgba(0, 201, 167, 0.05) 100%);
  animation: fadeInDown 0.8s ease-out forwards;
}

@keyframes fadeInDown {
  from {
    opacity: 0;
    transform: translateY(-20px);
  }

  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.hero-logo {
  max-width: 280px;
  height: auto;
  margin-bottom: 1.5rem;
  display: inline-block;
  animation: fadeInDown 0.8s ease-out forwards;
  filter: drop-shadow(0 10px 15px rgba(0, 0, 0, 0.05));
}

.hero-section h1 {
  font-size: 3.5rem;
  font-weight: 800;
  margin-bottom: 1rem;
  letter-spacing: -0.02em;
}

.hero-section p {
  font-size: 1.2rem;
  max-width: 600px;
  margin: 0 auto 2rem auto;
  line-height: 1.6;
  color: var(--text-body);
}

.btn-primary {
  background-color: var(--btn-primary-bg);
  color: var(--btn-primary-text);
  border: none;
  padding: 1rem 2rem;
  font-size: 1.1rem;
  font-weight: 600;
  border-radius: 50px;
  cursor: pointer;
  transition: all 0.3s ease;
  box-shadow: 0 4px 15px rgba(108, 99, 255, 0.3);
}

.btn-primary:hover {
  background-color: var(--primary-hover);
  transform: translateY(-2px);
  box-shadow: 0 6px 20px rgba(108, 99, 255, 0.4);
}

/* Search Section */
.search-section {
  padding: 3rem 2rem;
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 1rem;
  max-width: 800px;
  margin: 0 auto;
}

.search-input {
  flex: 1;
  padding: 1rem 1.5rem;
  font-size: 1rem;
  border: 1px solid #E2E8F0;
  border-radius: 50px;
  outline: none;
  transition: all 0.3s ease;
  background-color: var(--white);
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.02);
}

.search-input:focus {
  border-color: var(--primary);
  box-shadow: 0 0 0 3px rgba(108, 99, 255, 0.2);
}

.filter-dropdown {
  padding: 1rem 1.5rem;
  font-size: 1rem;
  border: 1px solid #E2E8F0;
  border-radius: 50px;
  outline: none;
  background-color: var(--white);
  cursor: pointer;
  transition: all 0.3s ease;
  color: var(--text-body);
}

.filter-dropdown:focus {
  border-color: var(--primary);
  box-shadow: 0 0 0 3px rgba(108, 99, 255, 0.2);
}

/* Skills Grid Section */
.skills-container {
  padding: 2rem 2rem 5rem 2rem;
  max-width: 1200px;
  margin: 0 auto;
}

.skills-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
  gap: 2rem;
}

/* Skill Card */
.skill-card {
  background-color: var(--bg-card);
  border-radius: 16px;
  padding: 1.5rem;
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.05);
  transition: all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275);
  display: flex;
  flex-direction: column;
  border: 1px solid rgba(0, 0, 0, 0.03);
  animation: fadeInUp 0.6s ease-out forwards;
  opacity: 0;
}

/* Staggered animation delays for cards */
.skills-grid> :nth-child(1) {
  animation-delay: 0.1s;
}

.skills-grid> :nth-child(2) {
  animation-delay: 0.2s;
}

.skills-grid> :nth-child(3) {
  animation-delay: 0.3s;
}

.skills-grid> :nth-child(4) {
  animation-delay: 0.4s;
}

.skills-grid> :nth-child(5) {
  animation-delay: 0.5s;
}

.skills-grid> :nth-child(6) {
  animation-delay: 0.6s;
}

@keyframes fadeInUp {
  from {
    opacity: 0;
    transform: translateY(30px);
  }

  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.skill-card:hover {
  transform: translateY(-8px);
  box-shadow: 0 20px 40px rgba(26, 26, 46, 0.15);
  background-color: var(--dark);
  border-color: var(--dark);
}

.skill-card:hover .skill-name {
  color: var(--white);
}

.skill-card:hover .skill-stats {
  color: rgba(255, 255, 255, 0.8);
}

.skill-card:hover .btn-secondary {
  border-color: var(--white);
  color: var(--white);
}

.skill-card:hover .btn-secondary:hover {
  background-color: var(--white);
  color: var(--dark);
}

.skill-card-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 1rem;
}

.skill-icon {
  width: 48px;
  height: 48px;
  background-color: rgba(108, 99, 255, 0.1);
  color: var(--primary);
  border-radius: 12px;
  display: flex;
  justify-content: center;
  align-items: center;
  font-size: 1.5rem;
  font-weight: bold;
}

.skill-level {
  font-size: 0.8rem;
  font-weight: 600;
  padding: 0.4rem 0.8rem;
  border-radius: 50px;
  background-color: rgba(0, 201, 167, 0.1);
  color: var(--secondary);
}

.skill-level.beginner {
  background-color: rgba(0, 201, 167, 0.1);
  color: var(--secondary);
}

.skill-level.intermediate {
  background-color: rgba(108, 99, 255, 0.1);
  color: var(--primary);
}

.skill-level.advanced {
  background-color: rgba(26, 26, 46, 0.1);
  color: var(--dark);
}

.skill-name {
  font-size: 1.3rem;
  font-weight: 700;
  margin-bottom: 0.5rem;
  transition: all 0.3s ease;
}

.skill-stats {
  font-size: 0.9rem;
  color: #64748b;
  margin-bottom: 1.5rem;
  display: flex;
  align-items: center;
  gap: 0.5rem;
  transition: all 0.3s ease;
}

.btn-secondary {
  margin-top: auto;
  background-color: transparent;
  color: var(--primary);
  border: 1px solid var(--primary);
  padding: 0.8rem;
  font-size: 1rem;
  font-weight: 600;
  border-radius: 8px;
  cursor: pointer;
  transition: all 0.3s ease;
  text-align: center;
}

.btn-secondary:hover {
  background-color: var(--primary);
  color: var(--white);
}

/* FAQ Section */
.faq-section {
  padding: 4rem 2rem 6rem 2rem;
  max-width: 800px;
  margin: 0 auto;
}

.faq-title {
  text-align: center;
  font-size: 2.5rem;
  margin-bottom: 3rem;
}

.faq-list {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.faq-item {
  background-color: var(--bg-card);
  border-radius: 12px;
  border: 1px solid #E2E8F0;
  overflow: hidden;
  transition: all 0.3s ease;
}

.faq-item.active {
  border-color: var(--primary);
  box-shadow: 0 4px 12px rgba(108, 99, 255, 0.1);
}

.faq-question {
  padding: 1.5rem;
  display: flex;
  justify-content: space-between;
  align-items: center;
  cursor: pointer;
  font-weight: 600;
  font-size: 1.1rem;
  color: var(--text-heading);
}

.faq-icon {
  transition: transform 0.3s ease;
  color: var(--primary);
}

.faq-item.active .faq-icon {
  transform: rotate(180deg);
}

.faq-answer {
  padding: 0 1.5rem;
  max-height: 0;
  overflow: hidden;
  transition: all 0.3s ease;
  color: var(--text-body);
  line-height: 1.6;
}

.faq-item.active .faq-answer {
  padding: 0 1.5rem 1.5rem 1.5rem;
  max-height: 300px;
}

/* Responsive */
@media (max-width: 768px) {
  .hero-section h1 {
    font-size: 2.5rem;
  }

  .search-section {
    flex-direction: column;
  }

  .search-input,
  .filter-dropdown {
    width: 100%;
    box-sizing: border-box;
  }

  .app-logo {
    width: 120px;
    /* ده بيتحكم في حجم اللوجو، تقدري تكبري أو تصغري الرقم */
    height: auto;
    /* عشان يحافظ على أبعاد الصورة ومتبقاش ممطوطة */
    display: block;
    /* عشان يخلي اللوجو في سطر لوحده */
    margin: 20px auto;
    /* عشان يخلي اللوجو في نص الصفحة بالظبط */
  }
}