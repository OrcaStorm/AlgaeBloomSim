# 🌊 Algae Bloom Simulator

An interactive, educational web application that simulates algae bloom dynamics in aquatic ecosystems. Learn about environmental factors, test management strategies, and explore real-world algae bloom events through an engaging, bilingual interface.

**🌐 Available in English and Vietnamese** | **🎨 Dark & Light Modes** | **📱 Mobile Responsive**

![Algae Bloom Simulator](https://img.shields.io/badge/Status-Active-success)
![License](https://img.shields.io/badge/License-MIT-blue)
![HTML5](https://img.shields.io/badge/HTML5-E34F26?logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?logo=javascript&logoColor=black)

## ✨ Features

### 🎮 Interactive Simulation
- **Real-time visualization** of algae growth with realistic cell rendering
- **Dynamic environmental controls** (temperature, nutrients, sunlight, water flow)
- **Adjustable simulation speed** (5 speed settings from Very Slow to Very Fast)
- **Live statistics dashboard** tracking peak coverage, days healthy, and interventions
- **Ecosystem health indicators** showing impact on fish, birds, plants, and oxygen levels

### 🎯 Challenge Scenarios
Test your skills with 5 real-world inspired scenarios:
1. **Save Lake Erie** - Agricultural runoff crisis ($500K budget, 60 days)
2. **Caribbean Sargassum Crisis** - Massive seaweed bloom ($1M budget, 90 days)
3. **Florida Red Tide Emergency** - Toxic algae outbreak ($750K budget, 45 days)
4. **Toledo Water Crisis** - Drinking water contamination ($300K budget, 30 days)
5. **Free Play** - Unlimited mode for experimentation

Each scenario includes:
- Pre-configured environmental conditions
- Budget constraints
- Time limits
- Specific goals (coverage targets, water quality restoration)
- Win/loss detection with visual feedback

### 🛠️ Management Actions
**Preventive Measures** (require periodic maintenance):
- **Water Filter** ($50K) - Removes 30% of nutrients, needs maintenance every 90 days
- **Aquatic Plants** ($25K) - Natural filtration, replanting needed every 120 days
- **Aeration System** ($75K) - Increases oxygen, servicing every 100 days
- **Runoff Control** ($150K) - Buffer zones, maintenance every 150 days
- **Shade Trees** ($35K) - Reduces sunlight, care needed every 180 days

**Emergency Treatments** (temporary effects):
- **Algaecide** ($100K) - Rapid reduction, lasts 30 days
- **Dredging** ($200K) - Permanent sediment removal
- **Bioaugmentation** ($120K) - Beneficial bacteria, lasts 60 days
- **Water Exchange** ($180K) - Fresh water influx, lasts 20 days

*All costs reflect real-world water restoration project expenses*

### 📚 Educational Content
**Learn More Page** includes:
- **Historical Timeline** - 8 major algae bloom events from 1972-2023
- **Types of Algae Blooms** - Detailed info on 5 types including Sargassum
- **Primary Causes** - Climate change, nutrient pollution, urban runoff
- **Environmental & Economic Impacts** - $4.6B annual cost in US alone
- **Organizations** - Links to NOAA, EPA, WHO, and conservation groups
- **Current Research** - Early detection, nutrient management, biological controls
- **Action Steps** - What individuals can do to help

### 🎨 Customization
- **Dark/Light Mode Toggle** - Subnautica-inspired dark theme or clean light theme
- **Bilingual Interface** - Complete English and Vietnamese translations
- **Mobile Optimized** - Responsive design works on all screen sizes
- **Persistent Preferences** - Language and theme choices saved locally

### 📊 Export & Tracking
- **Export Reports** - Download detailed simulation reports as text files
- **Real-time Event Log** - Track all significant events and changes
- **Statistics Dashboard** - Monitor long-term trends and performance
- **Wildlife Indicators** - Visual feedback on ecosystem health

## 🚀 Quick Start

### Option 1: Direct Use
1. Download or clone this repository
2. Open `index.html` in any modern web browser
3. No installation or build process required!

### Option 2: GitHub Pages
Visit the live demo: [Your GitHub Pages URL here]

### Option 3: Local Server
```bash
# Using Python 3
python -m http.server 8000

# Using Node.js
npx http-server

# Then open http://localhost:8000
```

## 📖 How to Use

### Basic Simulation
1. **Choose Language** - Click the language toggle (English/Tiếng Việt)
2. **Adjust Environment** - Use sliders to change temperature, nutrients, sunlight, and water flow
3. **Start Simulation** - Click the Play button to begin
4. **Manage Blooms** - Purchase actions to control algae growth
5. **Monitor Progress** - Watch statistics and ecosystem health indicators
6. **Export Results** - Download a detailed report of your simulation

### Challenge Mode
1. Click **🎯 Scenarios** button
2. Choose a challenge scenario
3. Simulation starts automatically with preset conditions
4. Work within budget and time constraints
5. Achieve the goal to win!
6. See success/failure results with visual feedback

### Learning Mode
1. Click **📚 Learn More** to access educational content
2. Explore the historical timeline of major algae bloom events
3. Read about different types of algae and their impacts
4. Learn about organizations fighting algae blooms
5. Discover what you can do to help

## 🎓 Educational Value

This simulator teaches:
- **Eutrophication processes** and nutrient cycling
- **Impact of climate change** on aquatic ecosystems
- **Agricultural runoff** and water pollution
- **Cost-benefit analysis** of environmental management
- **Real-world case studies** of algae bloom events
- **Ecosystem dynamics** and trophic interactions
- **Sustainable water management** strategies

Perfect for:
- 🏫 Environmental science classes
- 🌊 Marine biology education
- 🌍 Climate change awareness
- 💼 Water resource management training
- 👨‍🎓 Student research projects

## 🛠️ Technical Details

### Technologies Used
- **HTML5** - Semantic markup and Canvas API
- **CSS3** - Flexbox, Grid, animations, responsive design
- **Vanilla JavaScript** - No frameworks or dependencies
- **LocalStorage API** - Persistent user preferences

### Browser Compatibility
- ✅ Chrome/Edge (recommended)
- ✅ Firefox
- ✅ Safari
- ✅ Opera
- ✅ Mobile browsers (iOS Safari, Chrome Mobile)

### File Structure
```
algae-bloom-simulator/
├── index.html              # Main simulator page
├── learn-more.html         # Educational content page
├── styles.css              # Main simulator styles
├── learn-more.css          # Educational page styles
├── simulation.js           # Core simulation logic
├── translations.js         # Bilingual translations (simulator)
├── learn-more-translations.js  # Bilingual translations (learn more)
├── features.js             # Scenarios, dark mode, export
├── README.md               # This file
└── FEATURES.md             # Detailed feature documentation
```

## 🤝 Contributing

Contributions are welcome! Here are some ways you can help:

- 🐛 Report bugs or issues
- 💡 Suggest new features or scenarios
- 🌍 Add translations for other languages
- 📚 Improve educational content
- 🎨 Enhance visual design
- 📊 Add more real-world data

## 📄 License

This project is licensed under the MIT License - feel free to use it for educational purposes!

## 🙏 Acknowledgments

- Inspired by real-world algae bloom events and water quality challenges
- Educational content sourced from NOAA, EPA, WHO, and scientific research
- Color scheme inspired by Subnautica: Below Zero
- Built for environmental education and awareness

## 📞 Contact

Questions or feedback? Open an issue on GitHub!

---

**Made with 💙 for environmental education**
