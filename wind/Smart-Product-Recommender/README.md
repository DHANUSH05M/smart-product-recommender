# 🛍️ Smart Product Recommender Chatbot

A professional AI-powered chatbot that recommends real-world smart products available in India using Google Gemini API. Built with vanilla HTML, CSS, and JavaScript.

![Smart Product Recommender](https://img.shields.io/badge/AI-Powered-blue) ![Google Gemini](https://img.shields.io/badge/Google-Gemini-orange) ![Status](https://img.shields.io/badge/Status-Production%20Ready-green)

## ✨ Features

- 🤖 **AI-Powered Recommendations** - Integrated with Google Gemini 2.0 Flash API
- 📱 **Smart Product Categories** - Smartphones, Laptops, Smart TVs, Smartwatches, Earphones, Smart Fans, Smart ACs, Fridges, Washing Machines
- 💰 **Indian Market Focus** - All prices in ₹INR with products available in India
- 🎨 **Modern Dark Theme UI** - Professional chat interface with smooth animations
- 📦 **Offline Fallback Mode** - Local product catalog when API is unavailable
- 🔒 **Secure API Key Storage** - LocalStorage-based API key management
- 📱 **Fully Responsive** - Works seamlessly on desktop, tablet, and mobile
- ⚡ **Fast & Lightweight** - No external dependencies, pure vanilla JavaScript

## 🚀 Quick Start

### Prerequisites

- A modern web browser (Chrome, Firefox, Safari, Edge)
- Google Gemini API key (free from [Google AI Studio](https://makersuite.google.com/app/apikey))

### Installation

1. **Clone or download this project**
   ```bash
   cd Smart-Product-Recommender
   ```

2. **Open in browser**
   - Simply open `index.html` in your web browser
   - Or use a local server:
     ```bash
     # Python 3
     python -m http.server 8000
     
     # Node.js (with http-server)
     npx http-server
     ```

3. **Enter your API key**
   - On first launch, you'll see a modal asking for your Gemini API key
   - Enter your API key and click "Save & Continue"
   - Or click "Use Offline Mode" to use the local fallback catalog

## 🔑 Getting Your Google Gemini API Key

1. Visit [Google AI Studio](https://makersuite.google.com/app/apikey)
2. Sign in with your Google account
3. Click "Create API Key"
4. Copy the generated API key
5. Paste it in the chatbot modal when prompted

**Note:** The API key is stored securely in your browser's LocalStorage and never sent to any server except Google's Gemini API.

## 📖 Usage Examples

Try these queries in the chatbot:

- "smartphone under ₹30000"
- "best smart fan for bedroom"
- "laptop with good battery life"
- "smartwatch under ₹5000"
- "budget earphones with noise cancellation"
- "5 star AC for small room"
- "smart TV 43 inch"
- "washing machine front load"
- "double door fridge under ₹30000"

## 🏗️ Project Structure

```
Smart-Product-Recommender/
├── index.html          # Main HTML structure with chat UI
├── style.css           # Modern dark theme styling
├── script.js           # Core logic, API integration, fallback catalog
├── images/             # Directory for local product images (optional)
│   └── .gitkeep
└── README.md           # This file
```

## 🎨 Features Breakdown

### 1. **Google Gemini API Integration**
- Uses Gemini 2.0 Flash model for fast, accurate recommendations
- Structured JSON responses with product details
- Error handling with automatic fallback

### 2. **Fallback Product Catalog**
- Pre-loaded catalog of 25+ popular products
- Covers all major categories
- Works offline without API key

### 3. **Product Card Display**
- Elegant card layout with images
- Brand, name, price range in ₹INR
- 4 key features per product
- Hover effects and animations

### 4. **Chat Interface**
- Message bubbles for user and bot
- Typing indicator during API calls
- Smooth scrolling and animations
- Responsive design for all devices

### 5. **API Status Indicator**
- Real-time status display (AI Ready / Offline Mode)
- Color-coded status indicator
- Easy mode switching

## 🛠️ Customization

### Adding More Fallback Products

Edit `script.js` and add products to the `FALLBACK_CATALOG` object:

```javascript
const FALLBACK_CATALOG = {
    smartphones: [
        {
            name: "Product Name",
            brand: "Brand Name",
            price_range: "₹XX,XXX - ₹XX,XXX",
            features: [
                "Feature 1",
                "Feature 2",
                "Feature 3",
                "Feature 4"
            ],
            image_url: "https://images.unsplash.com/photo-xxxxx?w=400"
        }
    ]
};
```

### Changing Color Scheme

Edit CSS variables in `style.css`:

```css
:root {
    --accent-primary: #667eea;  /* Primary accent color */
    --accent-secondary: #764ba2; /* Secondary accent color */
    --bg-primary: #0f0f23;       /* Main background */
    /* ... more variables ... */
}
```

### Modifying API Prompt

Edit the prompt in `script.js` function `getGeminiRecommendations()`:

```javascript
const prompt = `Your custom prompt here...`;
```

## 🔧 Technical Details

### Technologies Used
- **HTML5** - Semantic markup
- **CSS3** - Modern styling with CSS Grid, Flexbox, animations
- **JavaScript (ES6+)** - Async/await, Fetch API, LocalStorage
- **Google Gemini API** - AI-powered recommendations

### Browser Compatibility
- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

### Performance
- First load: < 100ms
- API response: 1-3 seconds (depends on network)
- Fallback mode: Instant

## 🐛 Troubleshooting

### API Key Not Working
- Verify your API key is correct
- Check if you have API quota remaining
- Ensure you're connected to the internet

### Products Not Displaying
- Check browser console for errors
- Try using offline mode
- Verify image URLs are accessible

### Styling Issues
- Clear browser cache
- Ensure all files are in the correct directory
- Check for CSS file loading errors

## 📝 API Response Format

The Gemini API returns products in this JSON format:

```json
[
  {
    "name": "OnePlus Nord CE 3 Lite 5G",
    "brand": "OnePlus",
    "price_range": "₹19,999 - ₹21,999",
    "features": [
      "6.72\" 120Hz FHD+ Display",
      "Snapdragon 695 5G Processor",
      "108MP Triple Camera",
      "5000mAh Battery with 67W Fast Charging"
    ],
    "image_url": "https://images.unsplash.com/photo-xxxxx?w=400"
  }
]
```

## 🔐 Security & Privacy

- API keys are stored locally in browser LocalStorage
- No data is sent to third-party servers (except Google Gemini API)
- No user tracking or analytics
- All communication with Gemini API is over HTTPS

## 📄 License

This project is open source and available under the MIT License.

## 🤝 Contributing

Contributions are welcome! Feel free to:
- Add more products to the fallback catalog
- Improve the UI/UX
- Add new features
- Fix bugs
- Improve documentation

## 📧 Support

For issues or questions:
1. Check the troubleshooting section
2. Review the code comments
3. Test in offline mode first

## 🎯 Roadmap

Future enhancements:
- [ ] Product comparison feature
- [ ] Price tracking
- [ ] User preferences saving
- [ ] Voice input support
- [ ] Multi-language support
- [ ] Product reviews integration
- [ ] Direct purchase links

## 🙏 Acknowledgments

- Google Gemini API for AI capabilities
- Unsplash for product images
- Inter font family by Rasmus Andersson

---

**Made with ❤️ for Indian smart product shoppers**

**Version:** 1.0.0  
**Last Updated:** October 2025
