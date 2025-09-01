# Victor Garza - Portfolio Website

A modern, responsive portfolio website for Victor Garza, a full-stack software developer specializing in React, Node.js, and e-commerce solutions.

## 🚀 Live Demo

[View Live Site](https://victorgarza.netlify.app)

## ✨ Features

- **Responsive Design**: Optimized for all device sizes
- **Modern UI/UX**: Clean, professional design with smooth animations
- **Performance Optimized**: Fast loading with optimized assets
- **SEO Friendly**: Proper meta tags and semantic HTML
- **Accessibility**: WCAG compliant with keyboard navigation support
- **Contact Form**: Functional contact form with validation
- **Progressive Enhancement**: Works without JavaScript

## 🛠️ Tech Stack

- **Frontend**: HTML5, CSS3, JavaScript (ES6+)
- **Styling**: Tailwind CSS, Custom CSS
- **Fonts**: Google Fonts (Inter)
- **Icons**: Custom SVG icons
- **Deployment**: Netlify
- **Build Tools**: No build process (static site)

## 📁 Project Structure

```
├── index.html              # Main HTML file
├── assets/
│   ├── css/
│   │   └── styles.css      # Custom styles and enhancements
│   ├── js/
│   │   └── main.js         # JavaScript functionality
│   └── images/             # Image assets
├── netlify.toml            # Netlify configuration
├── package.json            # Project configuration and scripts
├── README.md               # Project documentation
└── _redirects             # Netlify redirects (if needed)
```

## 🚀 Deployment

### Netlify Deployment

This site is optimized for Netlify deployment:

1. **Connect Repository**: Link your Git repository to Netlify
2. **Build Settings**: 
   - Build command: (leave empty)
   - Publish directory: `.`
3. **Deploy**: Netlify will automatically deploy your site

### Manual Deployment

1. Drag and drop the entire folder to Netlify
2. Your site will be live immediately

## 🔧 Local Development

### Prerequisites

- Node.js (v14 or higher)
- npm or yarn

### Setup

1. Clone the repository:
```bash
git clone https://github.com/vicgmd/portfolio.git
cd portfolio
```

2. Install dependencies:
```bash
npm install
```

3. Start development server:
```bash
npm run dev
```

4. Open your browser to `http://localhost:3000`

### Available Scripts

- `npm run dev` - Start development server
- `npm run preview` - Preview the site on a different port
- `npm run validate` - Validate HTML
- `npm run lighthouse` - Run Lighthouse audit

## 📱 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## 🎨 Customization

### Colors

The site uses a dark theme with customizable colors in the CSS variables:

```css
:root {
  --primary-color: #667eea;
  --secondary-color: #764ba2;
  --background-dark: #1a202c;
  --text-light: #e2e8f0;
}
```

### Content

Update the content in `index.html`:

- Personal information in the hero section
- Work experience in the experience section
- Skills in the skills section
- Projects in the projects section

### Styling

- Main styles are in `assets/css/styles.css`
- Tailwind CSS classes are used throughout
- Custom animations and components are defined in the CSS file

## 📞 Contact Form

The contact form is configured to work with Netlify Forms:

1. Form submissions are handled by Netlify
2. You'll receive notifications via email
3. Spam protection is included

To set up:

1. Add `netlify` attribute to the form (already included)
2. Configure notifications in Netlify dashboard
3. Set up email notifications in Netlify settings

## 🔍 SEO Optimization

- Semantic HTML structure
- Meta tags for social sharing
- Proper heading hierarchy
- Alt text for images
- Structured data (JSON-LD) ready

## ♿ Accessibility

- WCAG 2.1 AA compliant
- Keyboard navigation support
- Screen reader friendly
- Focus indicators
- Semantic markup

## 📈 Performance

- Optimized images
- Minified CSS and JavaScript
- Efficient loading strategies
- Core Web Vitals optimized

## 🔒 Security

- Content Security Policy headers
- Security headers via Netlify
- Form validation and sanitization
- HTTPS enforcement

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📞 Support

If you have any questions or need help with deployment, feel free to [open an issue](https://github.com/vicgmd/portfolio/issues) or contact me directly.

## 🙏 Acknowledgments

- [Tailwind CSS](https://tailwindcss.com/) for the utility-first CSS framework
- [Google Fonts](https://fonts.google.com/) for the Inter font family
- [Netlify](https://netlify.com/) for hosting and deployment
- Design inspiration from modern portfolio trends

---

⭐ **Star this repo if you find it helpful!**
