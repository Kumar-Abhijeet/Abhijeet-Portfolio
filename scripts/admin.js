// Portfolio CRM Admin Panel JavaScript
class PortfolioCRM {
    constructor() {
        this.data = {
            projects: [
                {
                    id: 1,
                    title: "Sales Forecasting Dashboard",
                    description: "Built an interactive Tableau dashboard to predict sales trends using historical data and machine learning models. Improved forecasting accuracy by 25%.",
                    tags: ["Tableau", "Python", "SQL", "Forecasting"],
                    image: "images/sales-forecasting.jpg",
                    category: "all"
                },
                {
                    id: 2,
                    title: "Customer Segmentation Analysis",
                    description: "Performed RFM analysis and clustering to identify key customer segments. Created targeted marketing strategies that increased customer retention by 30%.",
                    tags: ["Python", "Pandas", "Scikit-learn", "Power BI"],
                    image: "images/customer-segmentation.jpg",
                    category: "all"
                },
                {
                    id: 3,
                    title: "Process Automation Dashboard",
                    description: "Automated data collection and reporting processes using Google Sheets API and Python. Reduced manual work by 80% and improved data accuracy.",
                    tags: ["Google APIs", "Python", "Automation", "Excel"],
                    image: "images/automation-dashboard.jpg",
                    category: "all"
                },
                {
                    id: 4,
                    title: "Lead Quality Analysis",
                    description: "Analyzed lead conversion patterns and built predictive models to score lead quality. Helped sales team prioritize efforts and increase conversion rates by 40%.",
                    tags: ["R", "Machine Learning", "Tableau", "Statistics"],
                    image: "images/lead-analysis.jpg",
                    category: "all"
                }
            ],
            skills: {
                programming: [
                    { name: "Python", level: 90 },
                    { name: "SQL", level: 85 },
                    { name: "R", level: 75 }
                ],
                analysis: [
                    { name: "Pandas", level: 92 },
                    { name: "NumPy", level: 88 },
                    { name: "Matplotlib", level: 85 },
                    { name: "Seaborn", level: 80 }
                ],
                visualization: [
                    { name: "Tableau", level: 85 },
                    { name: "Power BI", level: 82 },
                    { name: "Google Sheets", level: 90 }
                ],
                automation: [
                    { name: "Google APIs", level: 78 },
                    { name: "Google Sheets Automation", level: 85 },
                    { name: "Data Pipeline", level: 75 }
                ]
            },
            experience: [
                {
                    id: 1,
                    title: "Data Analyst",
                    company: "Current Role",
                    period: "2024 - Present",
                    description: "Analyzing complex datasets, creating insightful visualizations, and providing data-driven recommendations to support business decisions.",
                    achievements: [
                        "Developed automated reporting systems using Python and Google APIs",
                        "Created interactive dashboards in Tableau and Power BI",
                        "Improved data processing efficiency by 40% through automation"
                    ]
                },
                {
                    id: 2,
                    title: "MIS Inventory Analyst",
                    company: "Didactic Nest",
                    period: "2023 - 2024",
                    description: "Managed and analyzed inventory data, developed comprehensive reporting systems, and optimized inventory management processes through data-driven insights.",
                    achievements: [
                        "Implemented inventory tracking and analysis systems",
                        "Reduced inventory discrepancies by 35% through improved data monitoring",
                        "Created automated MIS reports for stakeholder decision-making",
                        "Streamlined inventory workflows using Excel and database management"
                    ]
                }
            ],
            blog: [
                {
                    id: 1,
                    title: "10 Python Pandas Tips Every Data Analyst Should Know",
                    excerpt: "Discover powerful Pandas techniques that can dramatically improve your data analysis workflow. From advanced filtering to memory optimization, these tips will make you more efficient.",
                    category: "Technical Guide",
                    date: "January 15, 2025",
                    readTime: "8 min read",
                    tags: ["Python", "Pandas", "Data Analysis"],
                    image: "images/blog-python-tips.jpg",
                    featured: true
                },
                {
                    id: 2,
                    title: "Tableau vs Power BI: A Practical Comparison for 2025",
                    excerpt: "An in-depth comparison of the two leading business intelligence tools based on real-world experience, cost analysis, and use case scenarios.",
                    category: "Comparison",
                    date: "January 8, 2025",
                    readTime: "6 min read",
                    tags: ["Tableau", "Power BI", "Business Intelligence"],
                    image: "images/blog-tableau-vs-powerbi.jpg",
                    featured: false
                },
                {
                    id: 3,
                    title: "Automating Data Workflows with Google Sheets API",
                    excerpt: "Step-by-step guide to building automated data pipelines using Google Sheets API, Python, and scheduling tools. Reduce manual work by 80%.",
                    category: "Automation",
                    date: "December 28, 2024",
                    readTime: "10 min read",
                    tags: ["Google API", "Automation", "Python"],
                    image: "images/blog-automation.jpg",
                    featured: false
                },
                {
                    id: 4,
                    title: "The Art of Data Storytelling: Making Numbers Compelling",
                    excerpt: "Learn how to transform raw data into compelling narratives that drive business decisions. Practical techniques for effective data communication.",
                    category: "Best Practices",
                    date: "December 20, 2024",
                    readTime: "7 min read",
                    tags: ["Data Visualization", "Communication", "Storytelling"],
                    image: "images/blog-data-storytelling.jpg",
                    featured: false
                }
            ],
            profile: {
                name: "Abhijeet Kumar",
                title: "Data & Business Analyst",
                description: "Transforming raw data into actionable insights with 1+ year of experience in data analysis, visualization, and business intelligence.",
                email: "abhijeet0kumar8@icloud.com",
                phone: "+917004157737",
                linkedin: "https://linkedin.com/in/abhijeet-kumar",
                github: "https://github.com/Kumar-Abhijeet"
            }
        };
        
        this.init();
    }

    init() {
        this.setupEventListeners();
        this.loadDashboard();
        this.loadProjects();
        this.loadSkills();
        this.loadExperience();
        this.loadBlog();
        this.loadProfile();
        this.autoSave();
    }

    setupEventListeners() {
        // Menu navigation
        document.querySelectorAll('.menu-item').forEach(item => {
            item.addEventListener('click', (e) => {
                const section = e.currentTarget.dataset.section;
                this.showSection(section);
            });
        });

        // Auto-save toggle
        const autoSaveToggle = document.getElementById('autosave-toggle');
        if (autoSaveToggle) {
            autoSaveToggle.addEventListener('change', (e) => {
                if (e.target.checked) {
                    this.autoSave();
                } else {
                    this.stopAutoSave();
                }
            });
        }
    }

    showSection(sectionName) {
        // Hide all sections
        document.querySelectorAll('.content-section').forEach(section => {
            section.classList.remove('active');
        });

        // Show target section
        document.getElementById(sectionName).classList.add('active');

        // Update menu
        document.querySelectorAll('.menu-item').forEach(item => {
            item.classList.remove('active');
        });
        document.querySelector(`[data-section="${sectionName}"]`).classList.add('active');

        // Load section-specific data
        switch(sectionName) {
            case 'dashboard':
                this.loadDashboard();
                break;
            case 'projects':
                this.loadProjects();
                break;
            case 'skills':
                this.loadSkills();
                break;
            case 'experience':
                this.loadExperience();
                break;
            case 'blog':
                this.loadBlog();
                break;
            case 'profile':
                this.loadProfile();
                break;
        }
    }

    loadDashboard() {
        document.getElementById('total-projects').textContent = this.data.projects.length;
        
        const totalSkills = Object.values(this.data.skills).reduce((total, category) => total + category.length, 0);
        document.getElementById('total-skills').textContent = totalSkills;
        
        document.getElementById('total-articles').textContent = this.data.blog.length;
        document.getElementById('total-experience').textContent = this.data.experience.length;
    }

    loadProjects() {
        const projectsList = document.getElementById('projects-list');
        projectsList.innerHTML = '';

        this.data.projects.forEach(project => {
            const projectCard = this.createProjectCard(project);
            projectsList.appendChild(projectCard);
        });
    }

    createProjectCard(project) {
        const card = document.createElement('div');
        card.className = 'project-card';
        card.innerHTML = `
            <div class="project-header">
                <h3 class="project-title">${project.title}</h3>
                <p class="project-description">${project.description}</p>
            </div>
            <div class="project-body">
                <div class="project-tags">
                    ${project.tags.map(tag => `<span class="project-tag">${tag}</span>`).join('')}
                </div>
                <div class="project-actions">
                    <button class="btn-edit" onclick="crm.editProject(${project.id})">
                        <i class="fas fa-edit"></i> Edit
                    </button>
                    <button class="btn-delete" onclick="crm.deleteProject(${project.id})">
                        <i class="fas fa-trash"></i> Delete
                    </button>
                </div>
            </div>
        `;
        return card;
    }

    loadSkills() {
        const categories = ['programming', 'analysis', 'visualization', 'automation'];
        const categoryNames = ['programming-skills', 'analysis-skills', 'visualization-skills', 'automation-skills'];

        categories.forEach((category, index) => {
            const skillsList = document.getElementById(categoryNames[index]);
            skillsList.innerHTML = '';

            this.data.skills[category].forEach(skill => {
                const skillItem = this.createSkillItem(skill, category);
                skillsList.appendChild(skillItem);
            });
        });
    }

    createSkillItem(skill, category) {
        const item = document.createElement('div');
        item.className = 'skill-item';
        item.innerHTML = `
            <span>${skill.name}</span>
            <div>
                <span class="skill-level">${skill.level}%</span>
                <button class="btn-edit" onclick="crm.editSkill('${skill.name}', '${category}')" style="margin-left: 0.5rem; padding: 0.25rem 0.5rem; font-size: 0.8rem;">
                    <i class="fas fa-edit"></i>
                </button>
                <button class="btn-delete" onclick="crm.deleteSkill('${skill.name}', '${category}')" style="margin-left: 0.25rem; padding: 0.25rem 0.5rem; font-size: 0.8rem;">
                    <i class="fas fa-trash"></i>
                </button>
            </div>
        `;
        return item;
    }

    loadExperience() {
        const experienceList = document.getElementById('experience-list');
        experienceList.innerHTML = '';

        this.data.experience.forEach(exp => {
            const expItem = this.createExperienceItem(exp);
            experienceList.appendChild(expItem);
        });
    }

    createExperienceItem(experience) {
        const item = document.createElement('div');
        item.className = 'experience-item';
        item.innerHTML = `
            <h3>${experience.title}</h3>
            <h4>${experience.company}</h4>
            <p><strong>${experience.period}</strong></p>
            <p>${experience.description}</p>
            <ul>
                ${experience.achievements.map(achievement => `<li>${achievement}</li>`).join('')}
            </ul>
            <div style="margin-top: 1rem;">
                <button class="btn-edit" onclick="crm.editExperience(${experience.id})">
                    <i class="fas fa-edit"></i> Edit
                </button>
                <button class="btn-delete" onclick="crm.deleteExperience(${experience.id})" style="margin-left: 0.5rem;">
                    <i class="fas fa-trash"></i> Delete
                </button>
            </div>
        `;
        return item;
    }

    loadBlog() {
        const blogList = document.getElementById('blog-list');
        blogList.innerHTML = '';

        this.data.blog.forEach(article => {
            const articleCard = this.createBlogCard(article);
            blogList.appendChild(articleCard);
        });
    }

    createBlogCard(article) {
        const card = document.createElement('div');
        card.className = 'blog-card';
        card.innerHTML = `
            <div class="blog-header">
                <h3>${article.title}</h3>
                <span class="badge">${article.category}</span>
            </div>
            <div class="project-body">
                <p>${article.excerpt}</p>
                <div class="project-tags">
                    ${article.tags.map(tag => `<span class="project-tag">${tag}</span>`).join('')}
                </div>
                <div style="margin-top: 1rem;">
                    <small><i class="fas fa-calendar"></i> ${article.date} • <i class="fas fa-clock"></i> ${article.readTime}</small>
                </div>
                <div class="project-actions" style="margin-top: 1rem;">
                    <button class="btn-edit" onclick="crm.editBlog(${article.id})">
                        <i class="fas fa-edit"></i> Edit
                    </button>
                    <button class="btn-delete" onclick="crm.deleteBlog(${article.id})">
                        <i class="fas fa-trash"></i> Delete
                    </button>
                </div>
            </div>
        `;
        return card;
    }

    loadProfile() {
        const profile = this.data.profile;
        document.getElementById('profile-name').value = profile.name;
        document.getElementById('profile-title').value = profile.title;
        document.getElementById('profile-description').value = profile.description;
        document.getElementById('profile-email').value = profile.email;
        document.getElementById('profile-phone').value = profile.phone;
        document.getElementById('profile-linkedin').value = profile.linkedin;
        document.getElementById('profile-github').value = profile.github;
    }

    // Modal Functions
    openProjectForm(projectId = null) {
        const project = projectId ? this.data.projects.find(p => p.id === projectId) : null;
        const modalBody = document.getElementById('modal-body');
        
        modalBody.innerHTML = `
            <form class="modal-form" id="project-form">
                <h2>${project ? 'Edit Project' : 'Add New Project'}</h2>
                <div class="form-group">
                    <label for="project-title">Project Title</label>
                    <input type="text" id="project-title" value="${project ? project.title : ''}" required>
                </div>
                <div class="form-group">
                    <label for="project-description">Description</label>
                    <textarea id="project-description" required>${project ? project.description : ''}</textarea>
                </div>
                <div class="form-group">
                    <label for="project-tags">Tags (comma separated)</label>
                    <input type="text" id="project-tags" value="${project ? project.tags.join(', ') : ''}" required>
                </div>
                <div class="form-group">
                    <label for="project-image">Image Path</label>
                    <input type="text" id="project-image" value="${project ? project.image : 'images/project-placeholder.jpg'}">
                </div>
                <button type="submit" class="btn-primary">${project ? 'Update Project' : 'Add Project'}</button>
            </form>
        `;

        document.getElementById('project-form').addEventListener('submit', (e) => {
            e.preventDefault();
            this.saveProject(projectId);
        });

        document.getElementById('modal').style.display = 'block';
    }

    openSkillForm(skillName = null, category = null) {
        const skill = skillName ? this.data.skills[category].find(s => s.name === skillName) : null;
        const modalBody = document.getElementById('modal-body');
        
        modalBody.innerHTML = `
            <form class="modal-form" id="skill-form">
                <h2>${skill ? 'Edit Skill' : 'Add New Skill'}</h2>
                <div class="form-group">
                    <label for="skill-name">Skill Name</label>
                    <input type="text" id="skill-name" value="${skill ? skill.name : ''}" required>
                </div>
                <div class="form-group">
                    <label for="skill-category">Category</label>
                    <select id="skill-category" required>
                        <option value="programming" ${category === 'programming' ? 'selected' : ''}>Programming Languages</option>
                        <option value="analysis" ${category === 'analysis' ? 'selected' : ''}>Data Analysis Libraries</option>
                        <option value="visualization" ${category === 'visualization' ? 'selected' : ''}>Visualization Tools</option>
                        <option value="automation" ${category === 'automation' ? 'selected' : ''}>Automation & APIs</option>
                    </select>
                </div>
                <div class="form-group">
                    <label for="skill-level">Skill Level (%)</label>
                    <input type="number" id="skill-level" min="0" max="100" value="${skill ? skill.level : ''}" required>
                </div>
                <button type="submit" class="btn-primary">${skill ? 'Update Skill' : 'Add Skill'}</button>
            </form>
        `;

        document.getElementById('skill-form').addEventListener('submit', (e) => {
            e.preventDefault();
            this.saveSkill(skillName, category);
        });

        document.getElementById('modal').style.display = 'block';
    }

    openExperienceForm(expId = null) {
        const experience = expId ? this.data.experience.find(e => e.id === expId) : null;
        const modalBody = document.getElementById('modal-body');
        
        modalBody.innerHTML = `
            <form class="modal-form" id="experience-form">
                <h2>${experience ? 'Edit Experience' : 'Add New Experience'}</h2>
                <div class="form-group">
                    <label for="exp-title">Job Title</label>
                    <input type="text" id="exp-title" value="${experience ? experience.title : ''}" required>
                </div>
                <div class="form-group">
                    <label for="exp-company">Company</label>
                    <input type="text" id="exp-company" value="${experience ? experience.company : ''}" required>
                </div>
                <div class="form-group">
                    <label for="exp-period">Period</label>
                    <input type="text" id="exp-period" value="${experience ? experience.period : ''}" required>
                </div>
                <div class="form-group">
                    <label for="exp-description">Description</label>
                    <textarea id="exp-description" required>${experience ? experience.description : ''}</textarea>
                </div>
                <div class="form-group">
                    <label for="exp-achievements">Achievements (one per line)</label>
                    <textarea id="exp-achievements">${experience ? experience.achievements.join('\n') : ''}</textarea>
                </div>
                <button type="submit" class="btn-primary">${experience ? 'Update Experience' : 'Add Experience'}</button>
            </form>
        `;

        document.getElementById('experience-form').addEventListener('submit', (e) => {
            e.preventDefault();
            this.saveExperience(expId);
        });

        document.getElementById('modal').style.display = 'block';
    }

    openBlogForm(articleId = null) {
        const article = articleId ? this.data.blog.find(a => a.id === articleId) : null;
        const modalBody = document.getElementById('modal-body');
        
        modalBody.innerHTML = `
            <form class="modal-form" id="blog-form">
                <h2>${article ? 'Edit Article' : 'Add New Article'}</h2>
                <div class="form-group">
                    <label for="blog-title">Article Title</label>
                    <input type="text" id="blog-title" value="${article ? article.title : ''}" required>
                </div>
                <div class="form-group">
                    <label for="blog-excerpt">Excerpt</label>
                    <textarea id="blog-excerpt" required>${article ? article.excerpt : ''}</textarea>
                </div>
                <div class="form-group">
                    <label for="blog-category">Category</label>
                    <input type="text" id="blog-category" value="${article ? article.category : ''}" required>
                </div>
                <div class="form-group">
                    <label for="blog-date">Date</label>
                    <input type="text" id="blog-date" value="${article ? article.date : new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}" required>
                </div>
                <div class="form-group">
                    <label for="blog-readtime">Read Time</label>
                    <input type="text" id="blog-readtime" value="${article ? article.readTime : '5 min read'}" required>
                </div>
                <div class="form-group">
                    <label for="blog-tags">Tags (comma separated)</label>
                    <input type="text" id="blog-tags" value="${article ? article.tags.join(', ') : ''}" required>
                </div>
                <div class="form-group">
                    <label for="blog-image">Image Path</label>
                    <input type="text" id="blog-image" value="${article ? article.image : 'images/project-placeholder.jpg'}">
                </div>
                <button type="submit" class="btn-primary">${article ? 'Update Article' : 'Add Article'}</button>
            </form>
        `;

        document.getElementById('blog-form').addEventListener('submit', (e) => {
            e.preventDefault();
            this.saveBlog(articleId);
        });

        document.getElementById('modal').style.display = 'block';
    }

    // Save Functions
    saveProject(projectId = null) {
        const title = document.getElementById('project-title').value;
        const description = document.getElementById('project-description').value;
        const tags = document.getElementById('project-tags').value.split(',').map(tag => tag.trim());
        const image = document.getElementById('project-image').value;

        if (projectId) {
            // Edit existing project
            const projectIndex = this.data.projects.findIndex(p => p.id === projectId);
            if (projectIndex !== -1) {
                this.data.projects[projectIndex] = {
                    ...this.data.projects[projectIndex],
                    title,
                    description,
                    tags,
                    image
                };
            }
        } else {
            // Add new project
            const newProject = {
                id: Math.max(...this.data.projects.map(p => p.id)) + 1,
                title,
                description,
                tags,
                image,
                category: "all"
            };
            this.data.projects.push(newProject);
        }

        this.closeModal();
        this.loadProjects();
        this.updatePortfolioFile();
        this.showNotification(projectId ? 'Project updated successfully!' : 'Project added successfully!');
    }

    saveSkill(oldSkillName = null, oldCategory = null) {
        const name = document.getElementById('skill-name').value;
        const category = document.getElementById('skill-category').value;
        const level = parseInt(document.getElementById('skill-level').value);

        if (oldSkillName && oldCategory) {
            // Edit existing skill
            const skillIndex = this.data.skills[oldCategory].findIndex(s => s.name === oldSkillName);
            if (skillIndex !== -1) {
                if (category === oldCategory) {
                    // Same category, just update
                    this.data.skills[category][skillIndex] = { name, level };
                } else {
                    // Different category, move skill
                    this.data.skills[oldCategory].splice(skillIndex, 1);
                    this.data.skills[category].push({ name, level });
                }
            }
        } else {
            // Add new skill
            this.data.skills[category].push({ name, level });
        }

        this.closeModal();
        this.loadSkills();
        this.updatePortfolioFile();
        this.showNotification(oldSkillName ? 'Skill updated successfully!' : 'Skill added successfully!');
    }

    saveExperience(expId = null) {
        const title = document.getElementById('exp-title').value;
        const company = document.getElementById('exp-company').value;
        const period = document.getElementById('exp-period').value;
        const description = document.getElementById('exp-description').value;
        const achievements = document.getElementById('exp-achievements').value.split('\n').filter(a => a.trim());

        if (expId) {
            // Edit existing experience
            const expIndex = this.data.experience.findIndex(e => e.id === expId);
            if (expIndex !== -1) {
                this.data.experience[expIndex] = {
                    ...this.data.experience[expIndex],
                    title,
                    company,
                    period,
                    description,
                    achievements
                };
            }
        } else {
            // Add new experience
            const newExp = {
                id: Math.max(...this.data.experience.map(e => e.id)) + 1,
                title,
                company,
                period,
                description,
                achievements
            };
            this.data.experience.push(newExp);
        }

        this.closeModal();
        this.loadExperience();
        this.updatePortfolioFile();
        this.showNotification(expId ? 'Experience updated successfully!' : 'Experience added successfully!');
    }

    saveBlog(articleId = null) {
        const title = document.getElementById('blog-title').value;
        const excerpt = document.getElementById('blog-excerpt').value;
        const category = document.getElementById('blog-category').value;
        const date = document.getElementById('blog-date').value;
        const readTime = document.getElementById('blog-readtime').value;
        const tags = document.getElementById('blog-tags').value.split(',').map(tag => tag.trim());
        const image = document.getElementById('blog-image').value;

        if (articleId) {
            // Edit existing article
            const articleIndex = this.data.blog.findIndex(a => a.id === articleId);
            if (articleIndex !== -1) {
                this.data.blog[articleIndex] = {
                    ...this.data.blog[articleIndex],
                    title,
                    excerpt,
                    category,
                    date,
                    readTime,
                    tags,
                    image
                };
            }
        } else {
            // Add new article
            const newArticle = {
                id: Math.max(...this.data.blog.map(a => a.id)) + 1,
                title,
                excerpt,
                category,
                date,
                readTime,
                tags,
                image,
                featured: false
            };
            this.data.blog.push(newArticle);
        }

        this.closeModal();
        this.loadBlog();
        this.updatePortfolioFile();
        this.showNotification(articleId ? 'Article updated successfully!' : 'Article added successfully!');
    }

    saveProfile() {
        this.data.profile = {
            name: document.getElementById('profile-name').value,
            title: document.getElementById('profile-title').value,
            description: document.getElementById('profile-description').value,
            email: document.getElementById('profile-email').value,
            phone: document.getElementById('profile-phone').value,
            linkedin: document.getElementById('profile-linkedin').value,
            github: document.getElementById('profile-github').value
        };

        this.updatePortfolioFile();
        this.showNotification('Profile updated successfully!');
    }

    // Delete Functions
    deleteProject(projectId) {
        if (confirm('Are you sure you want to delete this project?')) {
            this.data.projects = this.data.projects.filter(p => p.id !== projectId);
            this.loadProjects();
            this.updatePortfolioFile();
            this.showNotification('Project deleted successfully!');
        }
    }

    deleteSkill(skillName, category) {
        if (confirm('Are you sure you want to delete this skill?')) {
            this.data.skills[category] = this.data.skills[category].filter(s => s.name !== skillName);
            this.loadSkills();
            this.updatePortfolioFile();
            this.showNotification('Skill deleted successfully!');
        }
    }

    deleteExperience(expId) {
        if (confirm('Are you sure you want to delete this experience?')) {
            this.data.experience = this.data.experience.filter(e => e.id !== expId);
            this.loadExperience();
            this.updatePortfolioFile();
            this.showNotification('Experience deleted successfully!');
        }
    }

    deleteBlog(articleId) {
        if (confirm('Are you sure you want to delete this article?')) {
            this.data.blog = this.data.blog.filter(a => a.id !== articleId);
            this.loadBlog();
            this.updatePortfolioFile();
            this.showNotification('Article deleted successfully!');
        }
    }

    // Edit Functions
    editProject(projectId) {
        this.openProjectForm(projectId);
    }

    editSkill(skillName, category) {
        this.openSkillForm(skillName, category);
    }

    editExperience(expId) {
        this.openExperienceForm(expId);
    }

    editBlog(articleId) {
        this.openBlogForm(articleId);
    }

    // Utility Functions
    closeModal() {
        document.getElementById('modal').style.display = 'none';
    }

    showNotification(message) {
        // Create notification element
        const notification = document.createElement('div');
        notification.style.cssText = `
            position: fixed;
            top: 100px;
            right: 20px;
            background: linear-gradient(135deg, #10b981 0%, #059669 100%);
            color: white;
            padding: 1rem 2rem;
            border-radius: 8px;
            z-index: 10000;
            box-shadow: 0 5px 25px rgba(0, 0, 0, 0.2);
            animation: slideIn 0.3s ease;
        `;
        notification.textContent = message;
        document.body.appendChild(notification);

        // Remove after 3 seconds
        setTimeout(() => {
            notification.style.animation = 'slideOut 0.3s ease';
            setTimeout(() => {
                document.body.removeChild(notification);
            }, 300);
        }, 3000);
    }

    exportData() {
        const dataStr = JSON.stringify(this.data, null, 2);
        const dataBlob = new Blob([dataStr], {type: 'application/json'});
        const url = URL.createObjectURL(dataBlob);
        const link = document.createElement('a');
        link.href = url;
        link.download = 'portfolio-data.json';
        link.click();
        URL.revokeObjectURL(url);
        this.showNotification('Data exported successfully!');
    }

    generatePortfolioFiles() {
        if (window.PortfolioFileGenerator) {
            const generator = new PortfolioFileGenerator(this.data);
            generator.saveGeneratedFiles();
            this.showNotification('Portfolio files generated and downloaded!');
        } else {
            this.showNotification('Portfolio generator not available. Please refresh the page.');
        }
    }

    updatePortfolioFile() {
        // Save to localStorage
        localStorage.setItem('portfolioData', JSON.stringify(this.data));
        
        // Generate updated portfolio files
        if (window.PortfolioFileGenerator) {
            const generator = new PortfolioFileGenerator(this.data);
            const generatedFiles = generator.generateCompleteHTML();
            
            // Store generated HTML sections for manual update
            localStorage.setItem('generatedProjects', generatedFiles.projectsSection);
            localStorage.setItem('generatedSkills', generatedFiles.skillsSection);
            localStorage.setItem('generatedExperience', generatedFiles.experienceSection);
            localStorage.setItem('generatedBlog', generatedFiles.blogSection);
            localStorage.setItem('generatedProfile', JSON.stringify(generatedFiles.profileData));
        }
        
        // Update dashboard stats
        this.loadDashboard();
    }

    autoSave() {
        this.autoSaveInterval = setInterval(() => {
            this.updatePortfolioFile();
        }, 30000); // Auto-save every 30 seconds
    }

    stopAutoSave() {
        if (this.autoSaveInterval) {
            clearInterval(this.autoSaveInterval);
        }
    }
}

// Global functions for onclick handlers
window.crm = null;

function showSection(sectionName) {
    if (window.crm) {
        window.crm.showSection(sectionName);
    }
}

function openProjectForm() {
    if (window.crm) {
        window.crm.openProjectForm();
    }
}

function openSkillForm() {
    if (window.crm) {
        window.crm.openSkillForm();
    }
}

function openExperienceForm() {
    if (window.crm) {
        window.crm.openExperienceForm();
    }
}

function openBlogForm() {
    if (window.crm) {
        window.crm.openBlogForm();
    }
}

function saveProfile() {
    if (window.crm) {
        window.crm.saveProfile();
    }
}

function exportData() {
    if (window.crm) {
        window.crm.exportData();
    }
}

function generatePortfolioFiles() {
    if (window.crm) {
        window.crm.generatePortfolioFiles();
    }
}

function closeModal() {
    if (window.crm) {
        window.crm.closeModal();
    }
}

// Add CSS animations
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from { transform: translateX(100%); opacity: 0; }
        to { transform: translateX(0); opacity: 1; }
    }
    
    @keyframes slideOut {
        from { transform: translateX(0); opacity: 1; }
        to { transform: translateX(100%); opacity: 0; }
    }
`;
document.head.appendChild(style);

// Initialize CRM when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    window.crm = new PortfolioCRM();
    
    // Load saved data if available
    const savedData = localStorage.getItem('portfolioData');
    if (savedData) {
        try {
            window.crm.data = JSON.parse(savedData);
            window.crm.loadDashboard();
            window.crm.loadProjects();
            window.crm.loadSkills();
            window.crm.loadExperience();
            window.crm.loadBlog();
            window.crm.loadProfile();
        } catch (e) {
            console.error('Error loading saved data:', e);
        }
    }
});
