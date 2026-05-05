/* ============================
   1. DARK MODE LOGIC 
   ============================ */

// Get the elements
const themeToggleBtn = document.getElementById('theme-toggle');
const bodyElement = document.body;
const iconElement = themeToggleBtn.querySelector('i');

// Check if user has a saved preference in local storage
const currentTheme = localStorage.getItem('theme');

// Apply saved theme on load
if (currentTheme === 'dark') {
    bodyElement.classList.add('dark-mode');
    updateIcon(true);
}

// Listen for the button click
themeToggleBtn.addEventListener('click', function() {
    bodyElement.classList.toggle('dark-mode');
    
    const isDarkMode = bodyElement.classList.contains('dark-mode');
    
    // Save preference
    localStorage.setItem('theme', isDarkMode ? 'dark' : 'light');
    
    // Update icon text
    updateIcon(isDarkMode);
});

// Helper to switch the sun/moon icon
function updateIcon(isDark) {
    if (isDark) {
        iconElement.classList.remove('fa-moon');
        iconElement.classList.add('fa-sun');
        themeToggleBtn.innerHTML = '<i class="fa-solid fa-sun"></i> Light Mode';
    } else {
        iconElement.classList.remove('fa-sun');
        iconElement.classList.add('fa-moon');
        themeToggleBtn.innerHTML = '<i class="fa-solid fa-moon"></i> Dark Mode';
    }
}


/* ============================
   2. CHATBOT LOGIC (ANGELO PERSONA)
   ============================ */

const chatContainer = document.getElementById('chatContainer');
const openChatBtn = document.getElementById('openChatBtn');
const closeChatBtn = document.getElementById('closeChat');
const chatBody = document.getElementById('chatBody');
const userInput = document.getElementById('userInput');
const sendBtn = document.getElementById('sendBtn');

// Open Chat
if (openChatBtn) {
    openChatBtn.addEventListener('click', () => {
        chatContainer.style.display = 'flex';
        openChatBtn.style.display = 'none';
    });
}

// Close Chat
if (closeChatBtn) {
    closeChatBtn.addEventListener('click', () => {
        chatContainer.style.display = 'none';
        openChatBtn.style.display = 'flex';
    });
}

// Send Message Function
function sendMessage() {
    const text = userInput.value.trim();
    
    // Don't send empty messages
    if (text === "") return;

    // 1. Add User Message
    addMessage(text, 'user-message');
    userInput.value = ""; // Clear input

    // 2. Bot Responds (with delay)
    setTimeout(() => {
        const response = getBotResponse(text);
        addMessage(response, 'bot-message');
    }, 600);
}

// Handle "Enter" Key
function handleEnter(event) {
    if (event.key === "Enter") {
        sendMessage();
    }
}

// The "Brain" (Keyword Matching)
function getBotResponse(input) {
    const lowerInput = input.toLowerCase();

    if (lowerInput.includes("hello") || lowerInput.includes("hi")) {
        return "Hello! Thanks for checking out my work. How can I help?";
    }
    else if (lowerInput.includes("email") || lowerInput.includes("contact")) {
        return "You can reach me at johnangeloconcepcion8@gmail.com. I check my emails daily!";
    }
    else if (lowerInput.includes("skill") || lowerInput.includes("stack")) {
        return "I specialize in IoT, Machine Learning, and Hardware Integration. I'm also proficient in HTML, CSS, and System Integration.";
    }
    else if (lowerInput.includes("project") || lowerInput.includes("work")) {
        return "My recent favorites are the 'Airlink' Defense System and my IoT Predictive Analytics project. Which one do you want to know more about?";
    }
    else if (lowerInput.includes("airlink")) {
        return "Airlink was a defense project where I handled encryption and signal transmission. It was intense but rewarding!";
    }
    else if (lowerInput.includes("iot")) {
        return "For the IoT project, I built a system that predicts LPG usage using machine learning. It uses an ESP32 microcontroller.";
    }
    else if (lowerInput.includes("education") || lowerInput.includes("school")) {
        return "I studied Computer Engineering at Pamantasan ng Lungsod ng Maynila.";
    }
    else if (lowerInput.includes("linkedin")) {
        return "Let's connect! My profile is linked in the sidebar.";
    }
    else if (lowerInput.includes("tagalog") || lowerInput.includes("nagtatagalog") || lowerInput.includes("filipino")) {
        return "I'm fluent in Tagalog and English. I can communicate in both languages! Kaya ko rin mag-Tagalog!";
    }
        else if (lowerInput.includes("thank you")){
        return "You're welcome!";
    }
        else if (lowerInput.includes("maraming salamat") || lowerInput.includes("salamat")){
        return "Walang anuman!";
    }
    else {
        return "For more info, you can message me directly at my email. It's right below my profile!";
    }
}

// Helper: Add message to screen
function addMessage(text, className) {
    const div = document.createElement('div');
    div.classList.add(className);
    div.innerText = text;
    chatBody.appendChild(div);
    chatBody.scrollTop = chatBody.scrollHeight; // Auto-scroll
}

// Handle Button Options (for the click buttons inside chat)
function handleOption(option) {
    if (option === 'skills') sendMessage("What are your skills?");
    if (option === 'projects') sendMessage("Tell me about your projects");
    if (option === 'contact') sendMessage("How can I contact you?");
}

// ... (Your existing code) ...

// Handle Button Options (Restored functionality)
function handleOption(option) {
    // 1. Send the question as if the user typed it
    if (option === 'skills') {
        // Just visually show the text
        addMessage("What are your skills?", 'user-message');
        // Trigger the specific bot response
        setTimeout(() => {
            const response = getBotResponse("skills");
            addMessage(response, 'bot-message');
        }, 600);
    }
    
    if (option === 'projects') {
        addMessage("Tell me about your projects", 'user-message');
        setTimeout(() => {
            const response = getBotResponse("projects");
            addMessage(response, 'bot-message');
        }, 600);
    }
    
    if (option === 'contact') {
        addMessage("How can I contact you?", 'user-message');
        setTimeout(() => {
            const response = getBotResponse("contact");
            addMessage(response, 'bot-message');
        }, 600);
    }
}

// --- GALLERY SLIDER LOGIC ---
const gallerySlider = document.getElementById('gallerySlider');
const nextBtn = document.getElementById('nextBtn');
const prevBtn = document.getElementById('prevBtn');

if (gallerySlider && nextBtn && prevBtn) {
    
    // Scroll Right
    nextBtn.addEventListener('click', () => {
        gallerySlider.scrollBy({
            left: 300, // Distance to scroll (px)
            behavior: 'smooth'
        });
    });

    // Scroll Left
    prevBtn.addEventListener('click', () => {
        gallerySlider.scrollBy({
            left: -300, // Distance to scroll (px)
            behavior: 'smooth'
        });
    });
}

/* === SEASONAL SNOW LOGIC === */
function createSnow() {
    // 1. Get the current date
    const date = new Date();
    const currentMonth = date.getMonth(); // 0 = Jan, 11 = Dec

    // 2. Check if it is a "Ber" Month 
    // September (8), October (9), November (10), December (11)
    if (currentMonth >= 8) {
        
        const numberOfSnowflakes = 50; // How many dots you want
        
        for (let i = 0; i < numberOfSnowflakes; i++) {
            let snow = document.createElement("div");
            snow.className = "snowflake";
            
            // Randomize size (between 2px and 5px)
            let size = Math.random() * 3 + 2; 
            snow.style.width = size + "px";
            snow.style.height = size + "px";
            
            // Randomize starting position (left 0% to 100%)
            snow.style.left = Math.random() * 100 + "vw";
            
            // Randomize falling speed (between 3s and 8s)
            snow.style.animationDuration = Math.random() * 5 + 3 + "s";
            
            // Randomize start delay so they don't all drop at once
            snow.style.animationDelay = Math.random() * 5 + "s";
            
            document.body.appendChild(snow);
        }
    }
}

// Run the function immediately
createSnow();