// Blog Management System
class BlogManager {
    constructor() {
        this.articles = {
            'python-tips': {
                title: '10 Python Pandas Tips Every Data Analyst Should Know',
                category: 'Technical Guide',
                date: 'January 15, 2025',
                readTime: '8 min read',
                image: 'images/blog-python-tips.jpg',
                content: `
                    <p>As a data analyst, Pandas is one of your most powerful tools. After working with it extensively for over a year, I've discovered several techniques that can dramatically improve your workflow efficiency.</p>
                    
                    <h3>1. Use .query() for Complex Filtering</h3>
                    <p>Instead of chaining multiple boolean conditions, use the query method for cleaner, more readable code:</p>
                    <pre><code># Instead of this
df[(df['age'] > 25) & (df['salary'] > 50000) & (df['department'] == 'Engineering')]

# Use this
df.query("age > 25 and salary > 50000 and department == 'Engineering'")</code></pre>
                    
                    <h3>2. Memory Optimization with Data Types</h3>
                    <p>Optimize memory usage by choosing appropriate data types:</p>
                    <pre><code># Check memory usage
df.info(memory_usage='deep')

# Optimize numeric columns
df['age'] = pd.to_numeric(df['age'], downcast='integer')
df['salary'] = pd.to_numeric(df['salary'], downcast='float')</code></pre>
                    
                    <h3>3. Efficient Data Aggregation</h3>
                    <p>Use <code>agg()</code> for multiple aggregations in one go:</p>
                    <pre><code>df.groupby('department').agg({
    'salary': ['mean', 'median', 'std'],
    'age': ['min', 'max'],
    'performance': 'count'
})</code></pre>
                    
                    <h3>4. Handle Missing Data Strategically</h3>
                    <p>Different strategies for different scenarios:</p>
                    <ul>
                        <li>Forward fill for time series: <code>df.fillna(method='ffill')</code></li>
                        <li>Group-wise imputation: <code>df.groupby('category')['value'].transform(lambda x: x.fillna(x.mean()))</code></li>
                        <li>Interpolation for numerical data: <code>df.interpolate(method='linear')</code></li>
                    </ul>
                    
                    <h3>5. Vectorized String Operations</h3>
                    <p>Use <code>.str</code> accessor for efficient string operations:</p>
                    <pre><code># Extract domain from email
df['domain'] = df['email'].str.extract(r'@([^.]+)')

# Clean text data
df['clean_text'] = df['text'].str.lower().str.replace('[^a-zA-Z\s]', '')</code></pre>
                    
                    <p>These techniques have helped me reduce processing time by up to 60% in my projects. The key is to leverage Pandas' built-in optimizations rather than writing custom loops.</p>
                `
            },
            'tableau-vs-powerbi': {
                title: 'Tableau vs Power BI: A Practical Comparison for 2025',
                category: 'Comparison',
                date: 'January 8, 2025',
                readTime: '6 min read',
                image: 'images/blog-tableau-vs-powerbi.jpg',
                content: `
                    <p>Having worked extensively with both Tableau and Power BI over the past year, I've gained practical insights into when to use each tool. Here's my honest comparison based on real-world projects.</p>
                    
                    <h3>Cost Analysis</h3>
                    <p><strong>Power BI:</strong> More budget-friendly, especially if you're already in the Microsoft ecosystem. Starts at $10/user/month.</p>
                    <p><strong>Tableau:</strong> Premium pricing but offers more advanced features. Starts at $70/user/month for Tableau Creator.</p>
                    
                    <h3>Ease of Use</h3>
                    <p><strong>Power BI:</strong> Familiar interface for Excel users. Drag-and-drop functionality is intuitive. Great for business users.</p>
                    <p><strong>Tableau:</strong> Steeper learning curve but more powerful once mastered. Better for complex visualizations.</p>
                    
                    <h3>Data Connectivity</h3>
                    <p>Both tools excel here, but with different strengths:</p>
                    <ul>
                        <li><strong>Power BI:</strong> Seamless integration with Microsoft products (Excel, SQL Server, Azure)</li>
                        <li><strong>Tableau:</strong> Better support for big data sources and cloud platforms</li>
                    </ul>
                    
                    <h3>Visualization Capabilities</h3>
                    <p><strong>Tableau wins</strong> in this category. The flexibility and customization options are unmatched. You can create virtually any visualization you can imagine.</p>
                    <p><strong>Power BI</strong> has improved significantly but still lags behind in advanced visualizations.</p>
                    
                    <h3>Performance</h3>
                    <p>In my experience:</p>
                    <ul>
                        <li>Power BI performs better with smaller datasets (&lt;1M rows)</li>
                        <li>Tableau handles large datasets more efficiently</li>
                        <li>Both have improved significantly in cloud performance</li>
                    </ul>
                    
                    <h3>My Recommendation</h3>
                    <p><strong>Choose Power BI if:</strong></p>
                    <ul>
                        <li>You're already using Microsoft ecosystem</li>
                        <li>Budget is a primary concern</li>
                        <li>Users are primarily business analysts, not data scientists</li>
                    </ul>
                    
                    <p><strong>Choose Tableau if:</strong></p>
                    <ul>
                        <li>You need advanced visualization capabilities</li>
                        <li>Working with large, complex datasets</li>
                        <li>Have dedicated data visualization specialists</li>
                    </ul>
                    
                    <p>Ultimately, both are excellent tools. The choice depends on your specific use case, budget, and team expertise.</p>
                `
            },
            'automation-guide': {
                title: 'Automating Data Workflows with Google Sheets API',
                category: 'Automation',
                date: 'December 28, 2024',
                readTime: '10 min read',
                image: 'images/blog-automation.jpg',
                content: `
                    <p>One of my most impactful projects involved automating a manual reporting process that took 4 hours daily. Here's how I reduced it to 15 minutes using Google Sheets API and Python.</p>
                    
                    <h3>The Problem</h3>
                    <p>Our team was manually copying data from multiple sources into Google Sheets every morning. This included:</p>
                    <ul>
                        <li>Sales data from CRM</li>
                        <li>Website analytics from Google Analytics</li>
                        <li>Social media metrics from various platforms</li>
                        <li>Inventory data from ERP system</li>
                    </ul>
                    
                    <h3>The Solution Architecture</h3>
                    <p>I built a Python-based automation system with these components:</p>
                    
                    <h3>1. Setting Up Google Sheets API</h3>
                    <pre><code>import gspread
from google.oauth2.service_account import Credentials
import pandas as pd

# Setup credentials
scope = ['https://spreadsheets.google.com/feeds',
         'https://www.googleapis.com/auth/drive']
         
creds = Credentials.from_service_account_file('credentials.json', scopes=scope)
client = gspread.authorize(creds)</code></pre>
                    
                    <h3>2. Data Collection Functions</h3>
                    <pre><code>def fetch_sales_data():
    # Connect to CRM API
    # Process and clean data
    return clean_sales_df

def fetch_analytics_data():
    # Connect to Google Analytics API
    # Transform data
    return analytics_df

def fetch_social_metrics():
    # Aggregate social media data
    return social_df</code></pre>
                    
                    <h3>3. Google Sheets Integration</h3>
                    <pre><code>def update_sheet(sheet_name, data, worksheet='Sheet1'):
    sheet = client.open(sheet_name).worksheet(worksheet)
    
    # Clear existing data
    sheet.clear()
    
    # Update with new data
    sheet.update([data.columns.values.tolist()] + data.values.tolist())
    
    return f"Updated {len(data)} rows in {sheet_name}"</code></pre>
                    
                    <h3>4. Error Handling and Logging</h3>
                    <pre><code>import logging
from datetime import datetime

def automated_report_update():
    try:
        # Data collection
        sales_data = fetch_sales_data()
        analytics_data = fetch_analytics_data()
        
        # Update sheets
        update_sheet('Daily Sales Report', sales_data)
        update_sheet('Analytics Dashboard', analytics_data)
        
        logging.info(f"Report updated successfully at {datetime.now()}")
        
    except Exception as e:
        logging.error(f"Report update failed: {str(e)}")
        send_error_notification(str(e))</code></pre>
                    
                    <h3>5. Scheduling with GitHub Actions</h3>
                    <p>I used GitHub Actions for free cloud scheduling:</p>
                    <pre><code>name: Daily Report Update
on:
  schedule:
    - cron: '0 6 * * *'  # Run daily at 6 AM
jobs:
  update-reports:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v2
      - name: Set up Python
        uses: actions/setup-python@v2
        with:
          python-version: 3.8
      - name: Install dependencies
        run: pip install -r requirements.txt
      - name: Run automation
        run: python automated_report.py</code></pre>
                    
                    <h3>Results</h3>
                    <ul>
                        <li><strong>Time saved:</strong> 3 hours 45 minutes daily</li>
                        <li><strong>Accuracy improved:</strong> Eliminated human error</li>
                        <li><strong>Team satisfaction:</strong> Freed up time for analysis instead of data entry</li>
                        <li><strong>Cost savings:</strong> Approximately $2,000/month in labor costs</li>
                    </ul>
                    
                    <h3>Key Lessons Learned</h3>
                    <ol>
                        <li><strong>Start small:</strong> Automate one report first, then expand</li>
                        <li><strong>Error handling is crucial:</strong> Always plan for API failures</li>
                        <li><strong>Documentation matters:</strong> Others need to understand and maintain your automation</li>
                        <li><strong>Monitor performance:</strong> Set up alerts for when automation fails</li>
                    </ol>
                    
                    <p>This project demonstrated how automation can transform manual processes. The initial investment of 2 weeks development time now saves over 15 hours weekly.</p>
                `
            },
            'data-storytelling': {
                title: 'The Art of Data Storytelling: Making Numbers Compelling',
                category: 'Best Practices',
                date: 'December 20, 2024',
                readTime: '7 min read',
                image: 'images/blog-data-storytelling.jpg',
                content: `
                    <p>Data without context is just numbers. The real value comes from telling a story that drives action. Here's what I've learned about effective data storytelling from my experience presenting to stakeholders.</p>
                    
                    <h3>The Three-Act Structure</h3>
                    <p>Every good data story follows a classic narrative structure:</p>
                    
                    <h3>Act 1: Setup (The Context)</h3>
                    <ul>
                        <li>What business question are we trying to answer?</li>
                        <li>Why does this matter to the audience?</li>
                        <li>What's the current situation?</li>
                    </ul>
                    
                    <h3>Act 2: Conflict (The Analysis)</h3>
                    <ul>
                        <li>What does the data reveal?</li>
                        <li>What patterns or anomalies did you find?</li>
                        <li>What challenges or opportunities exist?</li>
                    </ul>
                    
                    <h3>Act 3: Resolution (The Action)</h3>
                    <ul>
                        <li>What should we do based on these insights?</li>
                        <li>What are the expected outcomes?</li>
                        <li>How will we measure success?</li>
                    </ul>
                    
                    <h3>Visualization Best Practices</h3>
                    
                    <h3>1. Choose the Right Chart Type</h3>
                    <ul>
                        <li><strong>Line charts:</strong> Trends over time</li>
                        <li><strong>Bar charts:</strong> Comparisons between categories</li>
                        <li><strong>Pie charts:</strong> Parts of a whole (use sparingly!)</li>
                        <li><strong>Scatter plots:</strong> Relationships between variables</li>
                        <li><strong>Heat maps:</strong> Patterns in large datasets</li>
                    </ul>
                    
                    <h3>2. Design for Your Audience</h3>
                    <p><strong>For Executives:</strong></p>
                    <ul>
                        <li>Lead with the bottom line impact</li>
                        <li>Use simple, clean visualizations</li>
                        <li>Focus on trends and high-level insights</li>
                    </ul>
                    
                    <p><strong>For Technical Teams:</strong></p>
                    <ul>
                        <li>Include methodology and confidence intervals</li>
                        <li>Show detailed breakdowns</li>
                        <li>Provide access to raw data</li>
                    </ul>
                    
                    <h3>3. Color Psychology in Data Visualization</h3>
                    <ul>
                        <li><strong>Red:</strong> Alerts, declines, problems</li>
                        <li><strong>Green:</strong> Growth, success, positive trends</li>
                        <li><strong>Blue:</strong> Neutral, professional, trustworthy</li>
                        <li><strong>Orange:</strong> Caution, attention-grabbing</li>
                    </ul>
                    
                    <h3>Common Storytelling Mistakes</h3>
                    
                    <h3>1. Leading with Methodology</h3>
                    <p><strong>Wrong:</strong> "I used a random forest model with 85% accuracy..."</p>
                    <p><strong>Right:</strong> "Customer churn will increase by 23% next quarter unless we take action..."</p>
                    
                    <h3>2. Overwhelming with Details</h3>
                    <p>Present 3 key insights maximum. Save details for appendix or follow-up discussions.</p>
                    
                    <h3>3. Ignoring the "So What?"</h3>
                    <p>Every insight should answer: "What should we do differently because of this information?"</p>
                    
                    <h3>A Real Example</h3>
                    <p>Instead of: "Sales decreased 12% in Q4 across all regions except North, which increased 3%. Product A declined 18% while Product B grew 7%."</p>
                    
                    <p>Try: "We're losing market share to competitors in our core business (Product A down 18%), but our new product line is gaining traction (Product B up 7%). We should double down on Product B marketing while investigating why Product A is declining."</p>
                    
                    <h3>Tools for Better Storytelling</h3>
                    <ul>
                        <li><strong>Tableau:</strong> Excellent for interactive dashboards</li>
                        <li><strong>Power BI:</strong> Great integration with Microsoft ecosystem</li>
                        <li><strong>Python/Matplotlib:</strong> Ultimate flexibility for custom visualizations</li>
                        <li><strong>Canva:</strong> Professional-looking infographics</li>
                        <li><strong>Figma:</strong> Custom dashboard design</li>
                    </ul>
                    
                    <h3>Measuring Story Impact</h3>
                    <p>Great data stories lead to action. Track:</p>
                    <ul>
                        <li>How many recommendations were implemented?</li>
                        <li>What business decisions changed?</li>
                        <li>How often do stakeholders reference your insights?</li>
                    </ul>
                    
                    <p>Remember: Your job isn't just to analyze data—it's to drive better business decisions through compelling storytelling.</p>
                `
            }
        };
        this.init();
    }

    init() {
        this.createBlogModal();
        this.initNewsletterForm();
    }

    createBlogModal() {
        const modal = document.createElement('div');
        modal.id = 'blogModal';
        modal.className = 'blog-modal';
        modal.innerHTML = `
            <div class="blog-modal-content">
                <div class="blog-modal-header">
                    <img id="blogModalImage" src="" alt="">
                    <button class="blog-modal-close" onclick="blogManager.closeModal()">&times;</button>
                </div>
                <div class="blog-modal-body">
                    <h1 class="blog-modal-title" id="blogModalTitle"></h1>
                    <div class="blog-modal-meta">
                        <span id="blogModalDate"></span>
                        <span id="blogModalReadTime"></span>
                        <span id="blogModalCategory"></span>
                    </div>
                    <div class="blog-modal-content-text" id="blogModalContent"></div>
                </div>
            </div>
        `;
        document.body.appendChild(modal);

        // Close modal when clicking outside
        modal.addEventListener('click', (e) => {
            if (e.target === modal) {
                this.closeModal();
            }
        });
    }

    openModal(articleId) {
        const article = this.articles[articleId];
        if (!article) return;

        const modal = document.getElementById('blogModal');
        document.getElementById('blogModalTitle').textContent = article.title;
        document.getElementById('blogModalDate').innerHTML = `<i class="fas fa-calendar"></i> ${article.date}`;
        document.getElementById('blogModalReadTime').innerHTML = `<i class="fas fa-clock"></i> ${article.readTime}`;
        document.getElementById('blogModalCategory').innerHTML = `<i class="fas fa-tag"></i> ${article.category}`;
        document.getElementById('blogModalContent').innerHTML = article.content;
        document.getElementById('blogModalImage').src = article.image;
        document.getElementById('blogModalImage').onerror = function() {
            this.src = 'images/project-placeholder.jpg';
        };

        modal.style.display = 'block';
        document.body.style.overflow = 'hidden';
    }

    closeModal() {
        const modal = document.getElementById('blogModal');
        modal.style.display = 'none';
        document.body.style.overflow = 'auto';
    }

    initNewsletterForm() {
        const form = document.querySelector('.newsletter-form');
        if (form) {
            form.addEventListener('submit', (e) => {
                e.preventDefault();
                const email = form.querySelector('input[type="email"]').value;
                
                if (email) {
                    // Simulate newsletter subscription
                    if (window.portfolioUtils) {
                        window.portfolioUtils.showNotification('Thank you for subscribing! You\'ll receive updates about new articles.', 'success');
                    }
                    form.reset();
                } else {
                    if (window.portfolioUtils) {
                        window.portfolioUtils.showNotification('Please enter a valid email address.', 'error');
                    }
                }
            });
        }
    }
}

// Global function for opening blog modals
window.openBlogModal = function(articleId) {
    if (window.blogManager) {
        window.blogManager.openModal(articleId);
    }
};

// Initialize blog manager
document.addEventListener('DOMContentLoaded', function() {
    window.blogManager = new BlogManager();
});
