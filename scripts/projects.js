// Projects data and functionality
class ProjectManager {
    constructor() {
        this.projects = [
            {
                id: 'lead_analysis',
                title: 'Lead Analysis Dashboard',
                description: 'Comprehensive analysis of lead generation data using Python, Pandas, and Tableau visualization.',
                image: 'images/lead-analysis.jpg',
                tags: ['Python', 'Pandas', 'Tableau', 'Data Analysis'],
                category: 'analytics',
                details: {
                    overview: 'A comprehensive lead analysis project that demonstrates data cleaning, statistical analysis, and visualization techniques.',
                    objectives: [
                        'Analyze lead conversion patterns',
                        'Identify high-performing channels',
                        'Create interactive dashboards',
                        'Provide actionable insights'
                    ],
                    tools: ['Python', 'Pandas', 'NumPy', 'Matplotlib', 'Seaborn', 'Tableau'],
                    duration: '2 weeks',
                    outcome: 'Increased lead conversion rate by 25% through data-driven recommendations'
                },
                tableauUrl: 'https://public.tableau.com/your-dashboard-url',
                powerBiUrl: null,
                githubUrl: 'https://github.com/Kumar-Abhijeet/lead-analysis'
            },
            {
                id: 'sales_forecasting',
                title: 'Sales Forecasting Model',
                description: 'Advanced time series analysis and forecasting model built with Python and machine learning algorithms.',
                image: 'images/sales-forecasting.jpg',
                tags: ['Python', 'Machine Learning', 'Time Series', 'Forecasting'],
                category: 'ml',
                details: {
                    overview: 'A sophisticated sales forecasting model using ARIMA and Prophet algorithms to predict future sales trends.',
                    objectives: [
                        'Analyze historical sales data',
                        'Build predictive models',
                        'Forecast future sales',
                        'Optimize inventory management'
                    ],
                    tools: ['Python', 'Scikit-learn', 'Prophet', 'ARIMA', 'Pandas', 'Matplotlib'],
                    duration: '3 weeks',
                    outcome: 'Achieved 92% accuracy in sales predictions'
                },
                tableauUrl: null,
                powerBiUrl: 'https://powerbi.microsoft.com/your-dashboard-url',
                githubUrl: 'https://github.com/Kumar-Abhijeet/sales-forecasting'
            },
            {
                id: 'customer_segmentation',
                title: 'Customer Segmentation Analysis',
                description: 'K-means clustering analysis to segment customers based on purchasing behavior and demographics.',
                image: 'images/customer-segmentation.jpg',
                tags: ['Python', 'K-Means', 'Clustering', 'Customer Analytics'],
                category: 'analytics',
                details: {
                    overview: 'Customer segmentation project using unsupervised machine learning to identify distinct customer groups.',
                    objectives: [
                        'Segment customers by behavior',
                        'Identify high-value customers',
                        'Develop targeted marketing strategies',
                        'Improve customer retention'
                    ],
                    tools: ['Python', 'Scikit-learn', 'K-Means', 'PCA', 'Seaborn', 'Plotly'],
                    duration: '2 weeks',
                    outcome: 'Identified 5 distinct customer segments leading to 30% increase in marketing ROI'
                },
                tableauUrl: 'https://public.tableau.com/customer-segmentation',
                powerBiUrl: null,
                githubUrl: 'https://github.com/Kumar-Abhijeet/customer-segmentation'
            },
            {
                id: 'automation_dashboard',
                title: 'Google Sheets Automation',
                description: 'Automated reporting system using Google APIs and Python for real-time data synchronization.',
                image: 'images/automation-dashboard.jpg',
                tags: ['Python', 'Google APIs', 'Automation', 'Real-time Data'],
                category: 'automation',
                details: {
                    overview: 'An automated data pipeline that synchronizes data between multiple sources and Google Sheets in real-time.',
                    objectives: [
                        'Automate data collection',
                        'Real-time data synchronization',
                        'Reduce manual work by 80%',
                        'Implement error handling'
                    ],
                    tools: ['Python', 'Google Sheets API', 'Google Drive API', 'Pandas', 'Schedule'],
                    duration: '1 week',
                    outcome: 'Reduced manual reporting time from 4 hours to 15 minutes daily'
                },
                tableauUrl: null,
                powerBiUrl: null,
                githubUrl: 'https://github.com/Kumar-Abhijeet/google-sheets-automation'
            }
        ];

        this.currentFilter = 'all';
        this.init();
    }

    init() {
        this.renderProjects();
        this.initFilters();
        this.initModal();
    }

    renderProjects() {
        const projectsGrid = document.querySelector('.projects-grid');
        if (!projectsGrid) return;

        projectsGrid.innerHTML = '';

        const filteredProjects = this.currentFilter === 'all' 
            ? this.projects 
            : this.projects.filter(project => project.category === this.currentFilter);

        filteredProjects.forEach(project => {
            const projectCard = this.createProjectCard(project);
            projectsGrid.appendChild(projectCard);
        });

        // Trigger animations for new cards
        const newCards = projectsGrid.querySelectorAll('.project-card');
        if (window.animationController) {
            window.animationController.staggerAnimation(newCards, 'animate-fade-in-up', 150);
        }
    }

    createProjectCard(project) {
        const card = document.createElement('div');
        card.className = 'project-card';
        card.dataset.category = project.category;

        card.innerHTML = `
            <div class="project-image">
                <img src="${project.image}" alt="${project.title}" onerror="this.src='images/project-placeholder.jpg'">
                <div class="project-overlay">
                    <button class="btn-view-project" onclick="projectManager.openProjectModal('${project.id}')">
                        <i class="fas fa-eye"></i>
                        View Project
                    </button>
                </div>
            </div>
            <div class="project-content">
                <h3 class="project-title">${project.title}</h3>
                <p class="project-description">${project.description}</p>
                <div class="project-tags">
                    ${project.tags.map(tag => `<span class="tag">${tag}</span>`).join('')}
                </div>
                <div class="project-links">
                    ${project.githubUrl ? `<a href="${project.githubUrl}" target="_blank" class="project-link"><i class="fab fa-github"></i> Code</a>` : ''}
                    ${project.tableauUrl ? `<a href="#" onclick="projectManager.openTableauModal('${project.id}')" class="project-link"><i class="fas fa-chart-bar"></i> Tableau</a>` : ''}
                    ${project.powerBiUrl ? `<a href="#" onclick="projectManager.openPowerBIModal('${project.id}')" class="project-link"><i class="fas fa-chart-line"></i> Power BI</a>` : ''}
                </div>
            </div>
        `;

        return card;
    }

    initFilters() {
        // Create filter buttons if they don't exist
        const projectsSection = document.getElementById('projects');
        if (!projectsSection) return;

        let filterContainer = projectsSection.querySelector('.project-filters');
        
        if (!filterContainer) {
            filterContainer = document.createElement('div');
            filterContainer.className = 'project-filters';
            filterContainer.innerHTML = `
                <button class="filter-btn active" data-filter="all">All Projects</button>
                <button class="filter-btn" data-filter="analytics">Analytics</button>
                <button class="filter-btn" data-filter="ml">Machine Learning</button>
                <button class="filter-btn" data-filter="automation">Automation</button>
            `;

            const sectionTitle = projectsSection.querySelector('.section-title');
            sectionTitle.insertAdjacentElement('afterend', filterContainer);
        }

        // Add filter functionality
        const filterButtons = filterContainer.querySelectorAll('.filter-btn');
        filterButtons.forEach(button => {
            button.addEventListener('click', () => {
                const filter = button.dataset.filter;
                this.setFilter(filter);
                
                // Update active button
                filterButtons.forEach(btn => btn.classList.remove('active'));
                button.classList.add('active');
            });
        });
    }

    setFilter(filter) {
        this.currentFilter = filter;
        this.renderProjects();
    }

    initModal() {
        // Ensure modal exists
        if (!document.getElementById('projectModal')) {
            const modal = document.createElement('div');
            modal.id = 'projectModal';
            modal.className = 'modal';
            modal.innerHTML = `
                <div class="modal-content">
                    <span class="close" onclick="projectManager.closeModal()">&times;</span>
                    <div id="modalContent"></div>
                </div>
            `;
            document.body.appendChild(modal);
        }
    }

    openProjectModal(projectId) {
        const project = this.projects.find(p => p.id === projectId);
        if (!project) return;

        const modal = document.getElementById('projectModal');
        const modalContent = document.getElementById('modalContent');

        modalContent.innerHTML = this.createProjectModalContent(project);
        modal.style.display = 'block';

        // Close modal when clicking outside
        modal.addEventListener('click', (e) => {
            if (e.target === modal) {
                this.closeModal();
            }
        });
    }

    createProjectModalContent(project) {
        return `
            <div class="project-modal-content">
                <div class="project-header">
                    <img src="${project.image}" alt="${project.title}" onerror="this.src='images/project-placeholder.jpg'">
                    <div class="project-header-info">
                        <h2>${project.title}</h2>
                        <p class="project-overview">${project.details.overview}</p>
                        <div class="project-meta">
                            <span class="meta-item"><i class="fas fa-clock"></i> ${project.details.duration}</span>
                            <span class="meta-item"><i class="fas fa-tools"></i> ${project.details.tools.length} Tools Used</span>
                        </div>
                    </div>
                </div>

                <div class="project-body">
                    <div class="project-section">
                        <h3>Objectives</h3>
                        <ul class="objectives-list">
                            ${project.details.objectives.map(obj => `<li>${obj}</li>`).join('')}
                        </ul>
                    </div>

                    <div class="project-section">
                        <h3>Tools & Technologies</h3>
                        <div class="tools-grid">
                            ${project.details.tools.map(tool => `<span class="tool-tag">${tool}</span>`).join('')}
                        </div>
                    </div>

                    <div class="project-section">
                        <h3>Key Outcome</h3>
                        <div class="outcome-highlight">
                            <i class="fas fa-trophy"></i>
                            <span>${project.details.outcome}</span>
                        </div>
                    </div>

                    <div class="project-actions">
                        ${project.githubUrl ? `<a href="${project.githubUrl}" target="_blank" class="btn btn-primary"><i class="fab fa-github"></i> View Code</a>` : ''}
                        ${project.tableauUrl ? `<button onclick="projectManager.openTableauModal('${project.id}')" class="btn btn-secondary"><i class="fas fa-chart-bar"></i> View in Tableau</button>` : ''}
                        ${project.powerBiUrl ? `<button onclick="projectManager.openPowerBIModal('${project.id}')" class="btn btn-secondary"><i class="fas fa-chart-line"></i> View in Power BI</button>` : ''}
                    </div>
                </div>
            </div>
        `;
    }

    openTableauModal(projectId) {
        const project = this.projects.find(p => p.id === projectId);
        if (!project || !project.tableauUrl) return;

        const modal = document.getElementById('projectModal');
        const modalContent = document.getElementById('modalContent');

        modalContent.innerHTML = `
            <div class="dashboard-modal">
                <h2>${project.title} - Tableau Dashboard</h2>
                <div class="dashboard-container">
                    <iframe 
                        src="${project.tableauUrl}" 
                        width="100%" 
                        height="600" 
                        frameborder="0"
                        allowfullscreen>
                    </iframe>
                </div>
                <div class="dashboard-actions">
                    <a href="${project.tableauUrl}" target="_blank" class="btn btn-primary">
                        <i class="fas fa-external-link-alt"></i> Open in New Tab
                    </a>
                    <button onclick="projectManager.closeModal()" class="btn btn-secondary">Close</button>
                </div>
            </div>
        `;

        modal.style.display = 'block';
    }

    openPowerBIModal(projectId) {
        const project = this.projects.find(p => p.id === projectId);
        if (!project || !project.powerBiUrl) return;

        const modal = document.getElementById('projectModal');
        const modalContent = document.getElementById('modalContent');

        modalContent.innerHTML = `
            <div class="dashboard-modal">
                <h2>${project.title} - Power BI Dashboard</h2>
                <div class="dashboard-container">
                    <iframe 
                        src="${project.powerBiUrl}" 
                        width="100%" 
                        height="600" 
                        frameborder="0"
                        allowfullscreen>
                    </iframe>
                </div>
                <div class="dashboard-actions">
                    <a href="${project.powerBiUrl}" target="_blank" class="btn btn-primary">
                        <i class="fas fa-external-link-alt"></i> Open in New Tab
                    </a>
                    <button onclick="projectManager.closeModal()" class="btn btn-secondary">Close</button>
                </div>
            </div>
        `;

        modal.style.display = 'block';
    }

    closeModal() {
        const modal = document.getElementById('projectModal');
        modal.style.display = 'none';
    }

    addProject(projectData) {
        this.projects.push(projectData);
        this.renderProjects();
    }

    updateProject(projectId, updatedData) {
        const projectIndex = this.projects.findIndex(p => p.id === projectId);
        if (projectIndex !== -1) {
            this.projects[projectIndex] = { ...this.projects[projectIndex], ...updatedData };
            this.renderProjects();
        }
    }

    removeProject(projectId) {
        this.projects = this.projects.filter(p => p.id !== projectId);
        this.renderProjects();
    }
}

// Global functions for modal controls
window.openProjectModal = function(projectId) {
    if (window.projectManager) {
        window.projectManager.openProjectModal(projectId);
    }
};

window.closeProjectModal = function() {
    if (window.projectManager) {
        window.projectManager.closeModal();
    }
};

// Initialize project manager when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    window.projectManager = new ProjectManager();
});

// Add CSS for project components
const projectStyles = document.createElement('style');
projectStyles.textContent = `
    .project-filters {
        display: flex;
        justify-content: center;
        gap: 1rem;
        margin-bottom: 3rem;
        flex-wrap: wrap;
    }

    .filter-btn {
        padding: 0.75rem 1.5rem;
        border: 2px solid var(--primary-color);
        background: transparent;
        color: var(--primary-color);
        border-radius: 25px;
        cursor: pointer;
        font-weight: 500;
        transition: var(--transition);
    }

    .filter-btn:hover,
    .filter-btn.active {
        background: var(--gradient-primary);
        color: white;
        transform: translateY(-2px);
    }

    .project-links {
        display: flex;
        gap: 0.5rem;
        margin-top: 1rem;
        flex-wrap: wrap;
    }

    .project-link {
        display: inline-flex;
        align-items: center;
        gap: 0.5rem;
        padding: 0.5rem 1rem;
        background: var(--gradient-primary);
        color: white;
        text-decoration: none;
        border-radius: 20px;
        font-size: 0.85rem;
        font-weight: 500;
        transition: var(--transition);
    }

    .project-link:hover {
        transform: translateY(-2px);
        box-shadow: var(--shadow-medium);
    }

    .project-modal-content {
        max-width: 100%;
    }

    .project-header {
        display: grid;
        grid-template-columns: 200px 1fr;
        gap: 2rem;
        margin-bottom: 2rem;
        align-items: start;
    }

    .project-header img {
        width: 100%;
        height: 150px;
        object-fit: cover;
        border-radius: var(--border-radius);
    }

    .project-overview {
        color: var(--text-secondary);
        margin: 1rem 0;
        line-height: 1.6;
    }

    .project-meta {
        display: flex;
        gap: 1rem;
        flex-wrap: wrap;
    }

    .meta-item {
        display: flex;
        align-items: center;
        gap: 0.5rem;
        color: var(--text-light);
        font-size: 0.9rem;
    }

    .project-section {
        margin-bottom: 2rem;
    }

    .project-section h3 {
        color: var(--text-primary);
        margin-bottom: 1rem;
        font-size: 1.2rem;
    }

    .objectives-list {
        list-style: none;
        padding: 0;
    }

    .objectives-list li {
        position: relative;
        padding-left: 1.5rem;
        margin-bottom: 0.5rem;
        color: var(--text-secondary);
    }

    .objectives-list li::before {
        content: '✓';
        position: absolute;
        left: 0;
        color: var(--primary-color);
        font-weight: bold;
    }

    .tools-grid {
        display: flex;
        flex-wrap: wrap;
        gap: 0.5rem;
    }

    .tool-tag {
        background: var(--gradient-primary);
        color: white;
        padding: 0.5rem 1rem;
        border-radius: 20px;
        font-size: 0.85rem;
        font-weight: 500;
    }

    .outcome-highlight {
        display: flex;
        align-items: center;
        gap: 1rem;
        padding: 1.5rem;
        background: linear-gradient(135deg, #f0f9ff, #e0f2fe);
        border-radius: var(--border-radius);
        border-left: 4px solid var(--primary-color);
    }

    .outcome-highlight i {
        color: var(--primary-color);
        font-size: 1.5rem;
    }

    .project-actions {
        display: flex;
        gap: 1rem;
        justify-content: center;
        margin-top: 2rem;
        flex-wrap: wrap;
    }

    .dashboard-modal h2 {
        text-align: center;
        margin-bottom: 1.5rem;
        color: var(--text-primary);
    }

    .dashboard-container {
        border: 1px solid #e2e8f0;
        border-radius: var(--border-radius);
        overflow: hidden;
        margin-bottom: 1.5rem;
        background: white;
    }

    .dashboard-actions {
        display: flex;
        justify-content: center;
        gap: 1rem;
    }

    @media (max-width: 768px) {
        .project-header {
            grid-template-columns: 1fr;
            text-align: center;
        }

        .project-filters {
            gap: 0.5rem;
        }

        .filter-btn {
            padding: 0.5rem 1rem;
            font-size: 0.9rem;
        }

        .project-actions {
            flex-direction: column;
            align-items: center;
        }
    }
`;

document.head.appendChild(projectStyles);
