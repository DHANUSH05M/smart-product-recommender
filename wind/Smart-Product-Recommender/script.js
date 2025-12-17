// ===========================
// Configuration & State
// ===========================
const CONFIG = {
    GEMINI_API_URL: 'https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent',
    API_KEY_STORAGE: 'gemini_api_key',
    USE_FALLBACK_STORAGE: 'use_fallback_mode'
};

// Pre-configured API key
let apiKey = 'AIzaSyBuriyzm3ZdZkJEvT4a6LvTYCFaqpiQS6w';
let useFallbackMode = false;

// ===========================
// Fallback Product Catalog
// ===========================
const FALLBACK_CATALOG = {
    smartphones: [
        {
            name: "OnePlus Nord CE 3 Lite 5G",
            brand: "OnePlus",
            price_range: "₹19,999 - ₹21,999",
            features: [
                "6.72\" 120Hz FHD+ Display",
                "Snapdragon 695 5G Processor",
                "108MP Triple Camera",
                "5000mAh Battery with 67W Fast Charging"
            ]
        },
        {
            name: "Samsung Galaxy M34 5G",
            brand: "Samsung",
            price_range: "₹18,999 - ₹24,999",
            features: [
                "6.5\" Super AMOLED 120Hz Display",
                "Exynos 1280 Processor",
                "50MP Triple Camera Setup",
                "6000mAh Battery with 25W Charging"
            ]
        },
        {
            name: "Realme 11 Pro+ 5G",
            brand: "Realme",
            price_range: "₹27,999 - ₹31,999",
            features: [
                "6.7\" AMOLED Curved Display",
                "MediaTek Dimensity 7050",
                "200MP OIS Camera",
                "5000mAh with 100W SuperVOOC"
            ]
        }
    ],
    laptops: [
        {
            name: "HP Pavilion 15",
            brand: "HP",
            price_range: "₹55,999 - ₹65,999",
            features: [
                "12th Gen Intel Core i5",
                "15.6\" FHD IPS Display",
                "16GB RAM, 512GB SSD",
                "Up to 8 hours battery life"
            ]
        },
        {
            name: "Lenovo IdeaPad Slim 3",
            brand: "Lenovo",
            price_range: "₹42,999 - ₹52,999",
            features: [
                "AMD Ryzen 5 5500U",
                "15.6\" FHD Anti-Glare",
                "8GB RAM, 512GB SSD",
                "Lightweight 1.65kg design"
            ]
        },
        {
            name: "ASUS VivoBook 14",
            brand: "ASUS",
            price_range: "₹48,999 - ₹58,999",
            features: [
                "Intel Core i5 11th Gen",
                "14\" FHD NanoEdge Display",
                "8GB RAM, 512GB PCIe SSD",
                "Fingerprint sensor, Backlit keyboard"
            ]
        }
    ],
    smartwatches: [
        {
            name: "Fire-Boltt Phoenix Pro",
            brand: "Fire-Boltt",
            price_range: "₹2,499 - ₹3,999",
            features: [
                "1.39\" HD Display with Bluetooth Calling",
                "120+ Sports Modes",
                "SpO2 & Heart Rate Monitoring",
                "7 Days Battery Life"
            ]
        },
        {
            name: "Noise ColorFit Pro 4",
            brand: "Noise",
            price_range: "₹3,499 - ₹4,999",
            features: [
                "1.72\" TFT Display",
                "100+ Watch Faces",
                "Stress & Sleep Tracking",
                "10 Days Battery Backup"
            ]
        }
    ],
    earphones: [
        {
            name: "boAt Airdopes 141",
            brand: "boAt",
            price_range: "₹1,299 - ₹1,999",
            features: [
                "42H Total Playback Time",
                "ENx Technology for Clear Calls",
                "ASAP Charge - 10min=75min",
                "IPX4 Water Resistance"
            ]
        },
        {
            name: "OnePlus Buds Z2",
            brand: "OnePlus",
            price_range: "₹4,299 - ₹4,999",
            features: [
                "Active Noise Cancellation up to 40dB",
                "38 Hours Total Battery",
                "11mm Dynamic Drivers",
                "IP55 Water & Dust Resistant"
            ]
        }
    ],
    smarttvs: [
        {
            name: "Mi 5X 43-inch 4K TV",
            brand: "Xiaomi",
            price_range: "₹28,999 - ₹32,999",
            features: [
                "43\" 4K Ultra HD Display",
                "Dolby Vision & Dolby Atmos",
                "Android TV 11 with Google Assistant",
                "30W Speakers with DTS-X"
            ]
        },
        {
            name: "Samsung Crystal 4K Neo 50\"",
            brand: "Samsung",
            price_range: "₹42,999 - ₹48,999",
            features: [
                "50\" Crystal 4K Processor",
                "HDR10+ Support",
                "Tizen OS with SmartThings",
                "Q-Symphony & OTS Lite"
            ]
        }
    ],
    smartfans: [
        {
            name: "Atomberg Efficio+ 1200mm",
            brand: "Atomberg",
            price_range: "₹3,499 - ₹4,299",
            features: [
                "BLDC Motor - 65% Energy Saving",
                "Remote Control with Timer",
                "2-Year Warranty",
                "Air Delivery: 230 CMM"
            ]
        },
        {
            name: "Havells Stealth Air 1200mm",
            brand: "Havells",
            price_range: "₹2,899 - ₹3,599",
            features: [
                "High Speed 400 RPM",
                "Aerodynamic Design",
                "Energy Efficient 5-Star Rated",
                "Anti-Dust Technology"
            ]
        }
    ],
    smartacs: [
        {
            name: "Voltas 1.5 Ton 5 Star Inverter AC",
            brand: "Voltas",
            price_range: "₹32,999 - ₹38,999",
            features: [
                "5 Star Energy Rating - ISEER 4.7",
                "Copper Condenser Coil",
                "4-in-1 Adjustable Mode",
                "Anti-Dust Filter & Turbo Mode"
            ]
        },
        {
            name: "LG 1.5 Ton AI Convertible 6-in-1",
            brand: "LG",
            price_range: "₹42,999 - ₹49,999",
            features: [
                "AI Convertible 6-in-1 Cooling",
                "Dual Inverter Compressor",
                "HD Filter with Anti-Virus Protection",
                "Ocean Black Protection"
            ]
        }
    ],
    fridges: [
        {
            name: "Samsung 253L 3 Star Frost Free",
            brand: "Samsung",
            price_range: "₹23,990 - ₹27,990",
            features: [
                "253L Double Door Refrigerator",
                "Digital Inverter Technology",
                "Stabilizer Free Operation",
                "Convertible 5-in-1 Mode"
            ]
        },
        {
            name: "Whirlpool 265L Frost Free",
            brand: "Whirlpool",
            price_range: "₹25,990 - ₹29,990",
            features: [
                "265L 3 Star Inverter",
                "6th Sense IntelliFresh Technology",
                "Microblock Technology",
                "Stabilizer Free Operation"
            ]
        }
    ],
    washingmachines: [
        {
            name: "LG 7 Kg 5 Star Inverter",
            brand: "LG",
            price_range: "₹21,990 - ₹25,990",
            features: [
                "7 Kg Fully Automatic Front Load",
                "Direct Drive Technology",
                "6 Motion DD & Steam Wash",
                "Smart Diagnosis"
            ]
        },
        {
            name: "IFB 6.5 Kg Front Load",
            brand: "IFB",
            price_range: "₹24,990 - ₹28,990",
            features: [
                "6.5 Kg 5 Star Inverter",
                "AI Powered Wash Programs",
                "Aqua Energie Water Softener",
                "Crescent Moon Drum"
            ]
        }
    ]
};

// ===========================
// DOM Elements
// ===========================
const elements = {
    chatMessages: document.getElementById('chatMessages'),
    userInput: document.getElementById('userInput'),
    sendButton: document.getElementById('sendButton'),
    typingIndicator: document.getElementById('typingIndicator'),
    apiStatus: document.getElementById('apiStatus'),
    apiStatusText: document.getElementById('apiStatusText'),
    apiKeyModal: document.getElementById('apiKeyModal'),
    apiKeyInput: document.getElementById('apiKeyInput'),
    saveApiKey: document.getElementById('saveApiKey'),
    useFallback: document.getElementById('useFallback')
};

// ===========================
// Initialization
// ===========================
function init() {
    // API key is pre-configured, skip modal
    updateApiStatus();

    // Event listeners
    elements.sendButton.addEventListener('click', handleSendMessage);
    elements.userInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') handleSendMessage();
    });
}

// ===========================
// API Key Management
// ===========================
function showApiKeyModal() {
    elements.apiKeyModal.classList.remove('hidden');
}

function hideApiKeyModal() {
    elements.apiKeyModal.classList.add('hidden');
}

function saveApiKey() {
    const key = elements.apiKeyInput.value.trim();
    if (key) {
        apiKey = key;
        localStorage.setItem(CONFIG.API_KEY_STORAGE, key);
        useFallbackMode = false;
        localStorage.setItem(CONFIG.USE_FALLBACK_STORAGE, 'false');
        hideApiKeyModal();
        updateApiStatus();
        addBotMessage('✅ API key saved! I\'m ready to help you find the best smart products.');
    } else {
        alert('Please enter a valid API key');
    }
}

function enableFallbackMode() {
    useFallbackMode = true;
    localStorage.setItem(CONFIG.USE_FALLBACK_STORAGE, 'true');
    hideApiKeyModal();
    updateApiStatus();
    addBotMessage('📦 Running in offline mode with local product catalog. Recommendations will be based on pre-loaded data.');
}

function updateApiStatus() {
    if (useFallbackMode) {
        elements.apiStatus.style.background = 'var(--warning-color)';
        elements.apiStatusText.textContent = 'Offline Mode';
    } else if (apiKey) {
        elements.apiStatus.style.background = 'var(--success-color)';
        elements.apiStatusText.textContent = 'AI Ready';
    } else {
        elements.apiStatus.style.background = 'var(--error-color)';
        elements.apiStatusText.textContent = 'No API Key';
    }
}

// ===========================
// Message Handling
// ===========================
async function handleSendMessage() {
    const message = elements.userInput.value.trim();
    if (!message) return;

    // Add user message
    addUserMessage(message);
    elements.userInput.value = '';

    // Show typing indicator
    showTypingIndicator();

    try {
        let products;
        if (useFallbackMode) {
            products = await getFallbackRecommendations(message);
        } else {
            products = await getGeminiRecommendations(message);
        }

        hideTypingIndicator();
        displayProducts(products);
    } catch (error) {
        hideTypingIndicator();
        addBotMessage(`❌ Sorry, I encountered an error: ${error.message}. Let me try with offline data...`);
        
        // Fallback to local catalog on error
        const products = await getFallbackRecommendations(message);
        displayProducts(products);
    }
}

function addUserMessage(text) {
    const messageDiv = document.createElement('div');
    messageDiv.className = 'message user-message';
    messageDiv.innerHTML = `
        <div class="message-avatar">U</div>
        <div class="message-content">
            <div class="message-bubble">
                <p>${escapeHtml(text)}</p>
            </div>
        </div>
    `;
    elements.chatMessages.appendChild(messageDiv);
    scrollToBottom();
}

function addBotMessage(text) {
    const messageDiv = document.createElement('div');
    messageDiv.className = 'message bot-message';
    messageDiv.innerHTML = `
        <div class="message-avatar">
            <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
                <circle cx="16" cy="16" r="16" fill="url(#botGradient${Date.now()})"/>
                <circle cx="12" cy="13" r="2" fill="white"/>
                <circle cx="20" cy="13" r="2" fill="white"/>
                <path d="M11 19C11 19 12.5 21 16 21C19.5 21 21 19 21 19" stroke="white" stroke-width="2" stroke-linecap="round"/>
                <defs>
                    <linearGradient id="botGradient${Date.now()}" x1="0" y1="0" x2="32" y2="32">
                        <stop offset="0%" stop-color="#4F46E5"/>
                        <stop offset="100%" stop-color="#7C3AED"/>
                    </linearGradient>
                </defs>
            </svg>
        </div>
        <div class="message-content">
            <div class="message-bubble">
                <p>${text}</p>
            </div>
        </div>
    `;
    elements.chatMessages.appendChild(messageDiv);
    scrollToBottom();
}

function showTypingIndicator() {
    elements.typingIndicator.style.display = 'flex';
    scrollToBottom();
}

function hideTypingIndicator() {
    elements.typingIndicator.style.display = 'none';
}

function scrollToBottom() {
    setTimeout(() => {
        elements.chatMessages.parentElement.scrollTop = elements.chatMessages.parentElement.scrollHeight;
    }, 100);
}

// ===========================
// Gemini API Integration
// ===========================
async function getGeminiRecommendations(query) {
    const prompt = `You are a smart product recommendation assistant for Indian consumers. 
    
User Query: "${query}"

Return ONLY a valid JSON array of 3-6 real smart products available in India that match the query. Each product must have:
- "name": Product full name
- "brand": Brand name
- "price_range": Price in ₹INR format (e.g., "₹25,999 - ₹29,999")
- "features": Array of exactly 4 key features

Example format:
[
  {
    "name": "OnePlus Nord CE 3 Lite 5G",
    "brand": "OnePlus",
    "price_range": "₹19,999 - ₹21,999",
    "features": ["6.72\\" 120Hz Display", "Snapdragon 695", "108MP Camera", "5000mAh Battery"]
  }
]

Return ONLY the JSON array, no other text.`;

    const response = await fetch(`${CONFIG.GEMINI_API_URL}?key=${apiKey}`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify({
            contents: [{
                parts: [{
                    text: prompt
                }]
            }],
            generationConfig: {
                temperature: 0.7,
                maxOutputTokens: 2048
            }
        })
    });

    if (!response.ok) {
        throw new Error(`API request failed: ${response.statusText}`);
    }

    const data = await response.json();
    const textResponse = data.candidates[0].content.parts[0].text;
    
    // Extract JSON from response
    const jsonMatch = textResponse.match(/\[[\s\S]*\]/);
    if (!jsonMatch) {
        throw new Error('Invalid response format from API');
    }

    return JSON.parse(jsonMatch[0]);
}

// ===========================
// Fallback Recommendations
// ===========================
async function getFallbackRecommendations(query) {
    const queryLower = query.toLowerCase();
    let matchedProducts = [];

    // Determine product category
    if (queryLower.includes('phone') || queryLower.includes('mobile') || queryLower.includes('smartphone')) {
        matchedProducts = FALLBACK_CATALOG.smartphones;
    } else if (queryLower.includes('laptop') || queryLower.includes('notebook')) {
        matchedProducts = FALLBACK_CATALOG.laptops;
    } else if (queryLower.includes('watch') || queryLower.includes('smartwatch')) {
        matchedProducts = FALLBACK_CATALOG.smartwatches;
    } else if (queryLower.includes('earphone') || queryLower.includes('earbud') || queryLower.includes('headphone')) {
        matchedProducts = FALLBACK_CATALOG.earphones;
    } else if (queryLower.includes('tv') || queryLower.includes('television')) {
        matchedProducts = FALLBACK_CATALOG.smarttvs;
    } else if (queryLower.includes('fan')) {
        matchedProducts = FALLBACK_CATALOG.smartfans;
    } else if (queryLower.includes('ac') || queryLower.includes('air conditioner') || queryLower.includes('airconditioner')) {
        matchedProducts = FALLBACK_CATALOG.smartacs;
    } else if (queryLower.includes('fridge') || queryLower.includes('refrigerator')) {
        matchedProducts = FALLBACK_CATALOG.fridges;
    } else if (queryLower.includes('washing') || queryLower.includes('washer')) {
        matchedProducts = FALLBACK_CATALOG.washingmachines;
    } else {
        // Return mix of products
        matchedProducts = [
            ...FALLBACK_CATALOG.smartphones.slice(0, 1),
            ...FALLBACK_CATALOG.laptops.slice(0, 1),
            ...FALLBACK_CATALOG.smartwatches.slice(0, 1)
        ];
    }

    return matchedProducts;
}

// ===========================
// Product Display
// ===========================
function displayProducts(products) {
    if (!products || products.length === 0) {
        addBotMessage('😕 Sorry, I couldn\'t find any products matching your query. Try asking about smartphones, laptops, smart TVs, or other smart home devices.');
        return;
    }

    const messageDiv = document.createElement('div');
    messageDiv.className = 'message bot-message';
    
    const productsHtml = products.map(product => `
        <div class="product-card">
            <div class="product-details">
                <div class="product-brand">${escapeHtml(product.brand)}</div>
                <h3 class="product-name">${escapeHtml(product.name)}</h3>
                <div class="product-price">${escapeHtml(product.price_range)}</div>
                <ul class="product-features">
                    ${product.features.map(feature => `<li>${escapeHtml(feature)}</li>`).join('')}
                </ul>
            </div>
        </div>
    `).join('');

    messageDiv.innerHTML = `
        <div class="message-avatar">
            <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
                <circle cx="16" cy="16" r="16" fill="url(#productGradient${Date.now()})"/>
                <circle cx="12" cy="13" r="2" fill="white"/>
                <circle cx="20" cy="13" r="2" fill="white"/>
                <path d="M11 19C11 19 12.5 21 16 21C19.5 21 21 19 21 19" stroke="white" stroke-width="2" stroke-linecap="round"/>
                <defs>
                    <linearGradient id="productGradient${Date.now()}" x1="0" y1="0" x2="32" y2="32">
                        <stop offset="0%" stop-color="#4F46E5"/>
                        <stop offset="100%" stop-color="#7C3AED"/>
                    </linearGradient>
                </defs>
            </svg>
        </div>
        <div class="message-content">
            <div class="message-bubble">
                <p>🎯 Here are the best products I found for you:</p>
            </div>
            <div class="products-grid">
                ${productsHtml}
            </div>
        </div>
    `;

    elements.chatMessages.appendChild(messageDiv);
    scrollToBottom();
}

// ===========================
// Utility Functions
// ===========================
function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

// ===========================
// Initialize App
// ===========================
init();
