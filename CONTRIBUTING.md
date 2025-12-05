# Contributing to Algae Bloom Simulator

Thank you for your interest in contributing! This project welcomes contributions from everyone.

## 🌟 Ways to Contribute

### 🐛 Report Bugs
- Check if the bug has already been reported in Issues
- If not, create a new issue with:
  - Clear title and description
  - Steps to reproduce
  - Expected vs actual behavior
  - Browser and OS information
  - Screenshots if applicable

### 💡 Suggest Features
- Open an issue with the "enhancement" label
- Describe the feature and why it would be useful
- Include mockups or examples if possible

### 🌍 Add Translations
We currently support English and Vietnamese. To add a new language:

1. Copy the structure from `translations.js`
2. Add your language code (e.g., `es` for Spanish)
3. Translate all strings
4. Test thoroughly
5. Submit a pull request

### 📚 Improve Educational Content
- Add more historical events to the timeline
- Expand information about algae types
- Add more organizations and resources
- Improve accuracy of scientific content

### 🎯 Add New Scenarios
To add a new challenge scenario:

1. Edit `features.js`
2. Add to the `scenarios` object:
```javascript
'your-scenario-id': {
    name: 'Your Scenario Name',
    initialConditions: {
        temperature: 25,
        nutrients: 70,
        sunlight: 75,
        waterFlow: 40,
        algaeCells: 150
    },
    budget: 500000,
    timeLimit: 60,
    goal: { type: 'coverage', target: 20, operator: '<' }
}
```

3. Add translations in `translations.js`
4. Add a card in the scenarios modal in `index.html`

### 🎨 Improve Design
- Enhance visual appeal
- Improve accessibility
- Add animations
- Optimize for different screen sizes

## 🔧 Development Setup

1. **Clone the repository**
   ```bash
   git clone https://github.com/YOUR_USERNAME/algae-bloom-simulator.git
   cd algae-bloom-simulator
   ```

2. **Open in browser**
   - Simply open `index.html` in your browser
   - Or use a local server:
   ```bash
   python -m http.server 8000
   ```

3. **Make changes**
   - Edit files in your favorite editor
   - Refresh browser to see changes
   - No build process needed!

## 📝 Code Style Guidelines

### JavaScript
- Use meaningful variable names
- Add comments for complex logic
- Keep functions focused and small
- Use ES6+ features (const, let, arrow functions)
- Follow existing code style

### CSS
- Use BEM-like naming for classes
- Group related styles together
- Add comments for complex layouts
- Maintain mobile-first approach

### HTML
- Use semantic HTML5 elements
- Add `data-i18n` attributes for translatable text
- Keep structure clean and organized
- Ensure accessibility (ARIA labels, alt text)

## 🧪 Testing

Before submitting:
- [ ] Test in multiple browsers (Chrome, Firefox, Safari)
- [ ] Test on mobile devices
- [ ] Test both languages (English and Vietnamese)
- [ ] Test both themes (dark and light mode)
- [ ] Check all scenarios work correctly
- [ ] Verify no console errors
- [ ] Test export functionality

## 📤 Submitting Changes

1. **Fork the repository**
2. **Create a branch**
   ```bash
   git checkout -b feature/your-feature-name
   ```

3. **Make your changes**
   - Write clear, concise commit messages
   - Keep commits focused on single changes

4. **Test thoroughly**
   - Follow testing checklist above

5. **Push to your fork**
   ```bash
   git push origin feature/your-feature-name
   ```

6. **Create Pull Request**
   - Go to the original repository
   - Click "New Pull Request"
   - Select your branch
   - Describe your changes clearly
   - Reference any related issues

## 📋 Pull Request Guidelines

Your PR should:
- Have a clear title and description
- Reference related issues (e.g., "Fixes #123")
- Include screenshots for visual changes
- Pass all tests
- Follow code style guidelines
- Update documentation if needed

## ❓ Questions?

- Open an issue with the "question" label
- Check existing issues and discussions
- Be respectful and patient

## 📜 Code of Conduct

- Be respectful and inclusive
- Welcome newcomers
- Focus on constructive feedback
- Assume good intentions
- Help others learn

## 🎉 Recognition

Contributors will be:
- Listed in the README
- Credited in release notes
- Appreciated by the community!

---

Thank you for contributing to environmental education! 🌊💙
