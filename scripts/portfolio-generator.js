// Portfolio File Generator - Updates main portfolio files based on CRM data
class PortfolioFileGenerator {
    constructor(portfolioData) {
        this.data = portfolioData;
    }

    // Generate updated HTML for projects section
    generateProjectsHTML() {
        return this.data.projects.map(project => `
                <!-- ${project.title} -->
                <div class="project-card" data-category="all">
                    <div class="project-image">
                        <img src="${project.image}" alt="${project.title}" onerror="this.src='images/project-placeholder.jpg'">
                        <div class="project-overlay">
                            <button class="btn-view-project" onclick="openProjectModal('project${project.id}')">
                                <i class="fas fa-eye"></i>
                                View Project
                            </button>
                        </div>
                    </div>
                    <div class="project-content">
                        <h3 class="project-title">${project.title}</h3>
                        <p class="project-description">
                            ${project.description}
                        </p>
                        <div class="project-tags">
                            ${project.tags.map(tag => `<span class="tag">${tag}</span>`).join('\n                            ')}
                        </div>
                    </div>
                </div>`).join('\n\n');
    }

    // Generate updated HTML for skills section
    generateSkillsHTML() {
        const categories = {
            programming: 'Programming Languages',
            analysis: 'Data Analysis Libraries',
            visualization: 'Visualization Tools',
            automation: 'Automation & APIs'
        };

        return Object.keys(categories).map(categoryKey => `
                <div class="skill-category">
                    <h3 class="category-title">${categories[categoryKey]}</h3>
                    <div class="skills-list">
                        ${this.data.skills[categoryKey].map(skill => `
                        <div class="skill-item">
                            <span class="skill-name">${skill.name}</span>
                            <div class="skill-bar">
                                <div class="skill-progress" data-width="${skill.level}%"></div>
                            </div>
                        </div>`).join('')}
                    </div>
                </div>`).join('\n');
    }

    // Generate updated HTML for experience section
    generateExperienceHTML() {
        return this.data.experience.map(exp => `
                <div class="timeline-item">
                    <div class="timeline-dot"></div>
                    <div class="timeline-content">
                        <h3 class="timeline-title">${exp.title}</h3>
                        <p class="timeline-company">${exp.company}</p>
                        <p class="timeline-period">${exp.period}</p>
                        <p class="timeline-description">
                            ${exp.description}
                        </p>
                        <ul class="timeline-achievements">
                            ${exp.achievements.map(achievement => `<li>${achievement}</li>`).join('\n                            ')}
                        </ul>
                    </div>
                </div>`).join('\n');
    }

    // Generate updated HTML for blog section
    generateBlogHTML() {
        const featuredArticle = this.data.blog.find(article => article.featured);
        const regularArticles = this.data.blog.filter(article => !article.featured);

        let html = '';

        if (featuredArticle) {
            html += `
                <article class="blog-card featured">
                    <div class="blog-image">
                        <img src="${featuredArticle.image}" alt="${featuredArticle.title}" onerror="this.src='images/project-placeholder.jpg'">
                        <div class="blog-category">${featuredArticle.category}</div>
                    </div>
                    <div class="blog-content">
                        <div class="blog-meta">
                            <span class="blog-date">
                                <i class="fas fa-calendar"></i>
                                ${featuredArticle.date}
                            </span>
                            <span class="blog-read-time">
                                <i class="fas fa-clock"></i>
                                ${featuredArticle.readTime}
                            </span>
                        </div>
                        <h3 class="blog-title">${featuredArticle.title}</h3>
                        <p class="blog-excerpt">
                            ${featuredArticle.excerpt}
                        </p>
                        <div class="blog-tags">
                            ${featuredArticle.tags.map(tag => `<span class="blog-tag">${tag}</span>`).join('\n                            ')}
                        </div>
                        <a href="#" class="blog-link" onclick="openBlogModal('article${featuredArticle.id}')">
                            Read Full Article
                            <i class="fas fa-arrow-right"></i>
                        </a>
                    </div>
                </article>`;
        }

        html += regularArticles.map(article => `

                <article class="blog-card">
                    <div class="blog-image">
                        <img src="${article.image}" alt="${article.title}" onerror="this.src='images/project-placeholder.jpg'">
                        <div class="blog-category">${article.category}</div>
                    </div>
                    <div class="blog-content">
                        <div class="blog-meta">
                            <span class="blog-date">
                                <i class="fas fa-calendar"></i>
                                ${article.date}
                            </span>
                            <span class="blog-read-time">
                                <i class="fas fa-clock"></i>
                                ${article.readTime}
                            </span>
                        </div>
                        <h3 class="blog-title">${article.title}</h3>
                        <p class="blog-excerpt">
                            ${article.excerpt}
                        </p>
                        <div class="blog-tags">
                            ${article.tags.map(tag => `<span class="blog-tag">${tag}</span>`).join('\n                            ')}
                        </div>
                        <a href="#" class="blog-link" onclick="openBlogModal('article${article.id}')">
                            Read Full Article
                            <i class="fas fa-arrow-right"></i>
                        </a>
                    </div>
                </article>`).join('');

        return html;
    }

    // Generate complete updated HTML file
    generateCompleteHTML() {
        // This would read the existing HTML file and replace sections
        // For demonstration, we'll return instructions for manual update
        return {
            projectsSection: this.generateProjectsHTML(),
            skillsSection: this.generateSkillsHTML(),
            experienceSection: this.generateExperienceHTML(),
            blogSection: this.generateBlogHTML(),
            profileData: this.data.profile
        };
    }

    // Generate JavaScript data file for dynamic loading
    generateDataJS() {
        return `// Auto-generated portfolio data
const portfolioData = ${JSON.stringify(this.data, null, 2)};

// Function to dynamically load project data
function loadDynamicProjects() {
    const projectsContainer = document.querySelector('.projects-grid');
    if (projectsContainer) {
        projectsContainer.innerHTML = portfolioData.projects.map(project => \`
            <div class="project-card" data-category="all">
                <div class="project-image">
                    <img src="\${project.image}" alt="\${project.title}" onerror="this.src='images/project-placeholder.jpg'">
                    <div class="project-overlay">
                        <button class="btn-view-project" onclick="openProjectModal('project\${project.id}')">
                            <i class="fas fa-eye"></i>
                            View Project
                        </button>
                    </div>
                </div>
                <div class="project-content">
                    <h3 class="project-title">\${project.title}</h3>
                    <p class="project-description">\${project.description}</p>
                    <div class="project-tags">
                        \${project.tags.map(tag => \`<span class="tag">\${tag}</span>\`).join('')}
                    </div>
                </div>
            </div>
        \`).join('');
    }
}

// Function to dynamically load skill data
function loadDynamicSkills() {
    const skillCategories = {
        'programming-skills': portfolioData.skills.programming,
        'analysis-skills': portfolioData.skills.analysis,
        'visualization-skills': portfolioData.skills.visualization,
        'automation-skills': portfolioData.skills.automation
    };

    Object.keys(skillCategories).forEach(categoryId => {
        const container = document.getElementById(categoryId);
        if (container) {
            container.innerHTML = skillCategories[categoryId].map(skill => \`
                <div class="skill-item">
                    <span class="skill-name">\${skill.name}</span>
                    <div class="skill-bar">
                        <div class="skill-progress" data-width="\${skill.level}%"></div>
                    </div>
                </div>
            \`).join('');
        }
    });
}

// Function to dynamically load experience data
function loadDynamicExperience() {
    const experienceContainer = document.querySelector('.timeline');
    if (experienceContainer) {
        experienceContainer.innerHTML = portfolioData.experience.map(exp => \`
            <div class="timeline-item">
                <div class="timeline-dot"></div>
                <div class="timeline-content">
                    <h3 class="timeline-title">\${exp.title}</h3>
                    <p class="timeline-company">\${exp.company}</p>
                    <p class="timeline-period">\${exp.period}</p>
                    <p class="timeline-description">\${exp.description}</p>
                    <ul class="timeline-achievements">
                        \${exp.achievements.map(achievement => \`<li>\${achievement}</li>\`).join('')}
                    </ul>
                </div>
            </div>
        \`).join('');
    }
}

// Function to dynamically load blog data
function loadDynamicBlog() {
    const blogContainer = document.querySelector('.blog-grid');
    if (blogContainer) {
        const featuredArticle = portfolioData.blog.find(article => article.featured);
        const regularArticles = portfolioData.blog.filter(article => !article.featured);

        let html = '';

        if (featuredArticle) {
            html += \`
                <article class="blog-card featured">
                    <div class="blog-image">
                        <img src="\${featuredArticle.image}" alt="\${featuredArticle.title}" onerror="this.src='images/project-placeholder.jpg'">
                        <div class="blog-category">\${featuredArticle.category}</div>
                    </div>
                    <div class="blog-content">
                        <div class="blog-meta">
                            <span class="blog-date">
                                <i class="fas fa-calendar"></i>
                                \${featuredArticle.date}
                            </span>
                            <span class="blog-read-time">
                                <i class="fas fa-clock"></i>
                                \${featuredArticle.readTime}
                            </span>
                        </div>
                        <h3 class="blog-title">\${featuredArticle.title}</h3>
                        <p class="blog-excerpt">\${featuredArticle.excerpt}</p>
                        <div class="blog-tags">
                            \${featuredArticle.tags.map(tag => \`<span class="blog-tag">\${tag}</span>\`).join('')}
                        </div>
                        <a href="#" class="blog-link" onclick="openBlogModal('article\${featuredArticle.id}')">
                            Read Full Article
                            <i class="fas fa-arrow-right"></i>
                        </a>
                    </div>
                </article>
            \`;
        }

        html += regularArticles.map(article => \`
            <article class="blog-card">
                <div class="blog-image">
                    <img src="\${article.image}" alt="\${article.title}" onerror="this.src='images/project-placeholder.jpg'">
                    <div class="blog-category">\${article.category}</div>
                </div>
                <div class="blog-content">
                    <div class="blog-meta">
                        <span class="blog-date">
                            <i class="fas fa-calendar"></i>
                            \${article.date}
                        </span>
                        <span class="blog-read-time">
                            <i class="fas fa-clock"></i>
                            \${article.readTime}
                        </span>
                    </div>
                    <h3 class="blog-title">\${article.title}</h3>
                    <p class="blog-excerpt">\${article.excerpt}</p>
                    <div class="blog-tags">
                        \${article.tags.map(tag => \`<span class="blog-tag">\${tag}</span>\`).join('')}
                    </div>
                    <a href="#" class="blog-link" onclick="openBlogModal('article\${article.id}')">
                        Read Full Article
                        <i class="fas fa-arrow-right"></i>
                    </a>
                </div>
            </article>
        \`).join('');

        blogContainer.innerHTML = html;
    }
}

// Initialize dynamic loading when DOM is ready
document.addEventListener('DOMContentLoaded', function() {
    loadDynamicProjects();
    loadDynamicSkills();
    loadDynamicExperience();
    loadDynamicBlog();
    
    // Update profile information
    const profile = portfolioData.profile;
    
    // Update hero section
    const heroTitle = document.querySelector('.hero-title .text-gradient');
    if (heroTitle) heroTitle.textContent = profile.name;
    
    const heroSubtitle = document.querySelector('.hero-subtitle');
    if (heroSubtitle) heroSubtitle.textContent = profile.title;
    
    const heroDescription = document.querySelector('.hero-description');
    if (heroDescription) heroDescription.textContent = profile.description;
    
    // Update social links
    const emailLinks = document.querySelectorAll('a[href^="mailto:"]');
    emailLinks.forEach(link => link.href = \`mailto:\${profile.email}\`);
    
    const phoneLinks = document.querySelectorAll('a[href^="tel:"]');
    phoneLinks.forEach(link => link.href = \`tel:\${profile.phone}\`);
    
    const linkedinLinks = document.querySelectorAll('a[href*="linkedin"]');
    linkedinLinks.forEach(link => link.href = profile.linkedin);
    
    const githubLinks = document.querySelectorAll('a[href*="github"]');
    githubLinks.forEach(link => link.href = profile.github);
});`;
    }

    // Method to save generated files (for demonstration)
    saveGeneratedFiles() {
        const generatedData = this.generateCompleteHTML();
        const generatedJS = this.generateDataJS();
        
        // Create downloadable files
        this.downloadFile('portfolio-projects.html', generatedData.projectsSection);
        this.downloadFile('portfolio-skills.html', generatedData.skillsSection);
        this.downloadFile('portfolio-experience.html', generatedData.experienceSection);
        this.downloadFile('portfolio-blog.html', generatedData.blogSection);
        this.downloadFile('portfolio-data.js', generatedJS);
        
        return generatedData;
    }

    downloadFile(filename, content) {
        const blob = new Blob([content], { type: 'text/html' });
        const url = URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.href = url;
        link.download = filename;
        link.click();
        URL.revokeObjectURL(url);
    }
}

// Export for use in admin.js
if (typeof module !== 'undefined' && module.exports) {
    module.exports = PortfolioFileGenerator;
} else {
    window.PortfolioFileGenerator = PortfolioFileGenerator;
}
