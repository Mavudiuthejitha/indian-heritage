# Indian Heritage Explorer

A comprehensive web application dedicated to promoting awareness of Indian culture, heritage, historical places, and famous monuments. This interactive platform provides virtual tours, educational content, community discussions, and engaging quizzes to help users explore India's rich cultural legacy.

## Features

### Core Functionality
- **Interactive Monument Explorer** - Browse and learn about famous Indian monuments with detailed information
- **Virtual Tours** - Immersive 360° virtual tour experiences of heritage sites with interactive hotspots
- **Cultural Library** - Comprehensive collection of articles about Indian culture, traditions, dance, cuisine, and arts
- **Discussion Forums** - Community-driven discussions about heritage, conservation, and cultural topics
- **Knowledge Quizzes** - Interactive quizzes to test and enhance understanding of Indian culture
- **Search & Filter** - Advanced search and filtering capabilities for monuments by location, category, and period

### User Roles

#### 1. Admin
- Full access to all features
- User management and moderation
- Content approval and management
- Analytics and statistics dashboard
- Discussion moderation

#### 2. Cultural Enthusiast
- Explore monuments and heritage sites
- Participate in virtual tours
- Engage in community discussions
- Take knowledge quizzes
- Access cultural library content

#### 3. Content Creator
- Create and update educational content
- Manage monument information
- Develop cultural articles and resources
- Update existing content

#### 4. Tour Guide
- Create and manage virtual tours
- Provide detailed insights during tours
- Answer user queries
- Manage tour content and scenes

## Technology Stack

- **Frontend**: HTML5, CSS3, Vanilla JavaScript
- **Authentication**: JWT with localStorage
- **Data Storage**: Mock API with localStorage persistence
- **UI Framework**: Custom CSS with responsive design
- **Icons**: Font Awesome 6.4.0

## Getting Started

### Prerequisites
- Modern web browser (Chrome, Firefox, Safari, Edge)
- No server setup required - runs entirely in the browser

### Installation

1. Clone or download the repository
2. Open `index.html` in your web browser
3. Start exploring Indian heritage!

### Demo Accounts

Use these pre-configured accounts to test different user roles:

| Role | Email | Password |
|------|-------|----------|
| Admin | admin@heritage.com | admin123 |
| Cultural Enthusiast | enthusiast@heritage.com | user123 |
| Content Creator | creator@heritage.com | creator123 |
| Tour Guide | guide@heritage.com | guide123 |

## Usage Guide

### For Cultural Enthusiasts

1. **Explore Monuments**
   - Browse the monuments gallery
   - Use search and filters to find specific sites
   - Click on any monument for detailed information
   - View location, history, architecture, and tourist information

2. **Take Virtual Tours**
   - Navigate to the Virtual Tours section
   - Select a monument tour
   - Explore interactive scenes with hotspots
   - Learn about specific architectural features

3. **Participate in Discussions**
   - Visit the Discussions forum
   - Create new discussion threads
   - Reply to existing conversations
   - Like and share discussions

4. **Test Your Knowledge**
   - Access the Quizzes section
   - Choose a quiz category
   - Answer questions about Indian culture and heritage
   - View your score and explanations

### For Content Creators

1. **Manage Monuments**
   - Access Content Management panel
   - Add new monuments with detailed information
   - Update existing monument details
   - Upload images and descriptions

2. **Create Cultural Content**
   - Write articles about Indian culture
   - Add information about traditions and festivals
   - Create educational resources

### For Tour Guides

1. **Manage Virtual Tours**
   - Access Tour Management panel
   - Create new virtual tour experiences
   - Add interactive scenes and hotspots
   - Provide detailed commentary and insights

### For Administrators

1. **User Management**
   - View all registered users
   - Manage user roles and permissions
   - Monitor user activity

2. **Content Oversight**
   - Review and approve content submissions
   - Moderate discussions
   - Ensure information accuracy

3. **Analytics Dashboard**
   - View platform statistics
   - Monitor engagement metrics
   - Track content performance

## Project Structure

```
indian-heritage-explorer/
├── index.html          # Main HTML file with app structure
├── styles.css          # Complete styling with Indian-themed colors
├── mockAPI.js          # Mock API and data management
├── auth.js             # Authentication and authorization logic
├── app.js              # Main application logic and UI rendering
└── README.md           # Project documentation
```

## Featured Monuments

The application includes detailed information about:

1. **Taj Mahal** - Agra, Uttar Pradesh
2. **Red Fort** - Delhi
3. **Qutub Minar** - Delhi
4. **Hawa Mahal** - Jaipur, Rajasthan
5. **Gateway of India** - Mumbai, Maharashtra
6. **Mysore Palace** - Mysore, Karnataka
7. **Victoria Memorial** - Kolkata, West Bengal
8. **Konark Sun Temple** - Konark, Odisha

## Cultural Content Topics

- Classical Indian Dance Forms
- Indian Festival Traditions
- Traditional Indian Cuisine
- Indian Traditional Textiles
- Arts and Crafts

## Key Features Explained

### Authentication System
- JWT-based authentication
- Role-based access control
- Secure password handling
- Session persistence with localStorage

### Virtual Tours
- Interactive scene navigation
- Clickable hotspots with information
- Multi-scene tour experiences
- Professional guide narration

### Discussion Forums
- Category-based organization
- Like and reply functionality
- User profiles with roles
- Timestamp tracking

### Quiz System
- Multiple-choice questions
- Instant feedback
- Explanations for answers
- Score tracking and results

## Design Highlights

### Color Scheme
The application uses India's national flag colors:
- Orange (#FF9933) - Primary color
- Green (#138808) - Secondary color
- Navy Blue (#000080) - Accent color
- White (#FFFFFF) - Background

### Responsive Design
- Mobile-friendly interface
- Adaptive layouts
- Touch-friendly controls
- Optimized for all screen sizes

## Browser Support

- Chrome (recommended)
- Firefox
- Safari
- Edge
- Opera

## Future Enhancements

Potential features for future development:
- Real backend integration with database
- User profiles with avatars
- Advanced quiz analytics
- Live guided tours with video
- Social sharing features
- Multilingual support
- Mobile app version
- AR/VR integration for tours
- Bookmark and favorites system
- User-generated content

## Contributing

To contribute to this project:
1. Fork the repository
2. Create your feature branch
3. Add your improvements
4. Test thoroughly
5. Submit a pull request

## Data Attribution

Monument information is compiled from public sources and historical records. Images are referenced from Unsplash for demonstration purposes.

## License

This project is open source and available for educational purposes.

## Contact & Support

For questions, feedback, or support:
- Create an issue in the repository
- Submit feature requests
- Report bugs

## Acknowledgments

Special thanks to:
- Archaeological Survey of India for historical information
- Indian cultural organizations
- Heritage conservation societies
- All contributors to Indian cultural documentation

---

**Made with ❤️ to promote and preserve Indian cultural heritage**

## Quick Start Commands

Just open `index.html` in your browser - no build process or server required!

```bash
# If you want to use a local server (optional)
# Python 3
python -m http.server 8000

# Python 2
python -m SimpleHTTPServer 8000

# Node.js
npx serve

# Then visit http://localhost:8000
```

Enjoy exploring India's magnificent heritage!
