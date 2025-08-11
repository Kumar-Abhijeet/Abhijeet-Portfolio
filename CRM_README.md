# Portfolio CRM System

A comprehensive Content Management System for dynamically managing your portfolio website.

## 🚀 Features

- **Dynamic Project Management**: Add, edit, and remove projects with images, descriptions, and tags
- **Skill Level Tracking**: Manage technical skills across multiple categories with percentage levels
- **Experience Timeline**: Add and update work experience with achievements
- **Blog Management**: Create and manage blog articles with categories and tags
- **Profile Updates**: Edit personal information and contact details
- **Auto-save Functionality**: Automatic saving every 30 seconds
- **Data Export**: Export all portfolio data as JSON
- **File Generation**: Generate updated HTML sections for manual integration

## 📁 Files Structure

```
Portfolio CRM/
├── admin.html              # Main CRM interface
├── index.html              # Portfolio website
├── styles/
│   ├── admin.css           # CRM styling
│   ├── main.css            # Portfolio main styles
│   └── animations.css      # Portfolio animations
├── scripts/
│   ├── admin.js            # CRM functionality
│   ├── portfolio-generator.js  # File generation
│   ├── main.js             # Portfolio main scripts
│   ├── animations.js       # Portfolio animations
│   ├── projects.js         # Portfolio projects
│   ├── visualizations.js  # Portfolio charts
│   └── blog.js             # Portfolio blog
└── images/                 # Portfolio images
```

## 🎯 Getting Started

### 1. Access the CRM
Open `admin.html` in your web browser to access the admin panel.

### 2. Navigate Sections
Use the sidebar menu to navigate between different management sections:
- **Dashboard**: Overview and statistics
- **Projects**: Manage portfolio projects
- **Skills**: Update technical skills
- **Experience**: Add work experience
- **Blog**: Manage articles
- **Profile**: Update personal info
- **Settings**: System preferences

## 📊 Dashboard Features

### Overview Statistics
- Total projects count
- Technical skills count
- Blog articles count
- Work experience count

### Recent Activity
- Track recent changes and updates
- View modification history

### Quick Actions
- Direct access to add new content
- Shortcut buttons for common tasks

## 🔧 Project Management

### Adding Projects
1. Click "Add New Project" button
2. Fill in project details:
   - **Title**: Project name
   - **Description**: Detailed explanation
   - **Tags**: Technology tags (comma-separated)
   - **Image Path**: Path to project image
3. Click "Add Project" to save

### Editing Projects
1. Click "Edit" button on any project card
2. Modify fields as needed
3. Click "Update Project" to save changes

### Deleting Projects
1. Click "Delete" button on project card
2. Confirm deletion in the popup

## 🛠️ Skills Management

### Skill Categories
- **Programming Languages**: Python, SQL, R, etc.
- **Data Analysis Libraries**: Pandas, NumPy, Matplotlib, etc.
- **Visualization Tools**: Tableau, Power BI, Google Sheets
- **Automation & APIs**: Google APIs, automation tools

### Managing Skills
1. **Add Skill**: Click "Add New Skill" button
2. **Edit Skill**: Click edit button next to skill
3. **Delete Skill**: Click delete button next to skill
4. **Skill Level**: Set percentage (0-100%)

## 💼 Experience Management

### Adding Experience
1. Click "Add Experience" button
2. Fill in details:
   - **Job Title**: Position name
   - **Company**: Company name
   - **Period**: Date range (e.g., "2023 - 2024")
   - **Description**: Role description
   - **Achievements**: List of accomplishments (one per line)

### Timeline Display
- Chronological timeline layout
- Visual timeline with dots and connecting lines
- Expandable achievement lists

## 📝 Blog Management

### Article Properties
- **Title**: Article headline
- **Excerpt**: Brief description
- **Category**: Article category
- **Date**: Publication date
- **Read Time**: Estimated reading time
- **Tags**: Content tags
- **Image**: Article featured image
- **Featured**: Mark as featured article

### Article Management
1. **Add Article**: Click "Add Article" button
2. **Edit Article**: Click edit button on article card
3. **Delete Article**: Click delete button on article card

## 👤 Profile Management

### Editable Information
- Full Name
- Professional Title
- Description/Bio
- Email Address
- Phone Number
- LinkedIn URL
- GitHub URL

### Saving Changes
Click "Save Changes" button to update profile information across the portfolio.

## ⚙️ Settings & Configuration

### Theme Options
- Default theme
- Dark mode
- Light mode

### Feature Toggles
- **Animations**: Enable/disable portfolio animations
- **Auto-save**: Enable/disable automatic saving

### Data Management
- **Export Data**: Download portfolio data as JSON
- **Generate Files**: Create updated HTML sections

## 🔄 Auto-Save Feature

### How It Works
- Automatically saves changes every 30 seconds
- Stores data in browser localStorage
- Preserves work across browser sessions

### Manual Save
All forms include manual save buttons for immediate updates.

## 💾 Data Export & Backup

### Export Options
1. **JSON Export**: Complete portfolio data
2. **HTML Generation**: Updated code sections
3. **File Downloads**: Individual HTML sections

### File Generation
The "Generate Files" button creates downloadable HTML files:
- `portfolio-projects.html` - Projects section
- `portfolio-skills.html` - Skills section
- `portfolio-experience.html` - Experience section
- `portfolio-blog.html` - Blog section
- `portfolio-data.js` - JavaScript data file

## 🔧 Integration with Main Portfolio

### Method 1: Manual HTML Update
1. Generate files using "Generate Files" button
2. Copy generated HTML sections
3. Replace corresponding sections in `index.html`

### Method 2: Dynamic Loading (Recommended)
1. Include `portfolio-data.js` in your portfolio
2. Use provided loading functions:
   ```javascript
   loadDynamicProjects();
   loadDynamicSkills();
   loadDynamicExperience();
   loadDynamicBlog();
   ```

### Method 3: Auto-Update (Advanced)
For real-time updates, implement server-side file writing or use a headless CMS integration.

## 📱 Responsive Design

The CRM is fully responsive and works on:
- Desktop computers
- Tablets
- Mobile devices

## 🎨 Customization

### Styling
Edit `styles/admin.css` to customize:
- Color schemes
- Layout adjustments
- Animation preferences

### Functionality
Modify `scripts/admin.js` to add:
- New data fields
- Custom validation
- Additional features

## 🚨 Troubleshooting

### Common Issues

**Data Not Saving**
- Check if auto-save is enabled
- Manually save using form buttons
- Check browser localStorage permissions

**Files Not Generating**
- Ensure `portfolio-generator.js` is loaded
- Check browser console for errors
- Refresh the page and try again

**Missing Sections**
- Verify all required fields are filled
- Check for JavaScript errors
- Ensure proper file structure

### Browser Compatibility
- Chrome (recommended)
- Firefox
- Safari
- Edge

## 🔐 Security Notes

- CRM runs entirely in browser (client-side)
- No server-side database required
- Data stored in browser localStorage
- Export data regularly for backup

## 📈 Future Enhancements

### Planned Features
- Image upload functionality
- Rich text editor for descriptions
- Template system for projects
- Analytics integration
- Multi-user support
- Cloud storage integration

### Contributing
To add new features:
1. Modify the data structure in `admin.js`
2. Update form interfaces in `admin.html`
3. Add corresponding HTML generation in `portfolio-generator.js`
4. Test thoroughly across all sections

## 📞 Support

For issues or feature requests:
1. Check the troubleshooting section
2. Review browser console for errors
3. Ensure all files are properly linked
4. Verify JavaScript is enabled

## 📄 License

This CRM system is designed specifically for the Abhijeet Kumar portfolio. Feel free to adapt and modify for your own portfolio needs.

---

## Quick Start Checklist

- [ ] Open `admin.html` in web browser
- [ ] Navigate through all sections
- [ ] Add sample project to test functionality
- [ ] Update skills with current levels
- [ ] Add work experience entries
- [ ] Create blog article
- [ ] Update profile information
- [ ] Test export and generation features
- [ ] Integrate with main portfolio website

**Happy portfolio managing! 🎉**
