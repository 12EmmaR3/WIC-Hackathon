// Animal data with fun facts and categories
const animals = [
    {
        name: "Panda",
        emoji: "🐼",
        fact: "Pandas have a special bone in their wrist that acts like a thumb, helping them grip bamboo!",
        category: "mammals"
    },
    {
        name: "Penguin",
        emoji: "🐧",
        fact: "Emperor penguins can dive deeper than 500 meters and hold their breath for over 20 minutes!",
        category: "birds"
    },
    {
        name: "Bunny",
        emoji: "🐰",
        fact: "Rabbits can sleep with their eyes open and can see behind them without turning their heads!",
        category: "mammals"
    },
    {
        name: "Otter",
        emoji: "🦦",
        fact: "Sea otters hold hands while sleeping so they don't drift apart in the ocean!",
        category: "aquatic"
    },
    {
        name: "Koala",
        emoji: "🐨",
        fact: "Koalas have fingerprints almost identical to humans and sleep up to 22 hours a day!",
        category: "mammals"
    },
    {
        name: "Hedgehog",
        emoji: "🦔",
        fact: "A hedgehog's spines are made of keratin, the same material as our fingernails!",
        category: "mammals"
    },
    {
        name: "Dolphin",
        emoji: "🐬",
        fact: "Dolphins can recognize themselves in mirrors and have unique whistles like human names!",
        category: "aquatic"
    },
    {
        name: "Sloth",
        emoji: "🦥",
        fact: "Sloths move so slowly that algae grows on their fur, giving them a greenish color!",
        category: "mammals"
    },
    {
        name: "Red Panda",
        emoji: "🐼",
        fact: "Red pandas use their fluffy tails as blankets to keep warm while sleeping in trees!",
        category: "mammals"
    },
    {
        name: "Capybara",
        emoji: "🦫",
        fact: "Capybaras are the world's largest living rodents and are semi-aquatic rodents from South America!",
        category: "mammals"
    },
    {
        name: "Quokka",
        emoji: "🐨",
        fact: "Quokkas are known as the 'world's friendliest animal' and always look like they're smiling!",
        category: "mammals"
    },
    {
        name: "Axolotl",
        emoji: "🦎",
        fact: "Axolotls can regenerate lost limbs and organs, including parts of their brain!",
        category: "reptiles"
    },
    {
        name: "Fox",
        emoji: "🦊",
        fact: "Fennec foxes have huge ears that help them cool down in the desert heat!",
        category: "mammals"
    },
    {
        name: "Seal",
        emoji: "🦭",
        fact: "Seals can dive as deep as 600 meters and hold their breath for up to 2 hours!",
        category: "aquatic"
    },
    {
        name: "Hamster",
        emoji: "🐹",
        fact: "Hamsters can store food in their cheek pouches that can be as big as their body!",
        category: "mammals"
    },
    {
        name: "Guinea Pig",
        emoji: "🐹",
        fact: "Guinea pigs purr just like cats when they're happy, and they're naturally social animals!",
        category: "mammals"
    },
    {
        name: "Flamingo",
        emoji: "🦩",
        fact: "Flamingos get their pink color from the food they eat, and they sleep standing on one leg!",
        category: "birds"
    },
    {
        name: "Giraffe",
        emoji: "🦒",
        fact: "Giraffes have 18-inch-long tongues that they use to grab leaves from tall trees!",
        category: "mammals"
    },
    {
        name: "Cheetah",
        emoji: "🐆",
        fact: "Cheetahs are the fastest land animals and can reach speeds of up to 70 mph!",
        category: "mammals"
    },
    {
        name: "Octopus",
        emoji: "🐙",
        fact: "Octopuses have three hearts and blue blood, and they can change color in milliseconds!",
        category: "aquatic"
    },
    {
        name: "Narwhal",
        emoji: "🦄",
        fact: "Narwhals have a long spiral tusk that's actually a sensitive tooth with millions of nerve endings!",
        category: "aquatic"
    },
    {
        name: "Peacock",
        emoji: "🦚",
        fact: "Male peacocks have over 200 feathers in their tail and dance to attract females!",
        category: "birds"
    },
    {
        name: "Lemur",
        emoji: "🐵",
        fact: "Lemurs have striped tails and live in social groups led by females who are the bosses!",
        category: "mammals"
    },
    {
        name: "Platypus",
        emoji: "🦆",
        fact: "Platypuses are one of the few venomous mammals and they lay eggs instead of giving birth!",
        category: "mammals"
    }
];

// Get the cards container
const cardsContainer = document.getElementById('cardsContainer');
const searchInput = document.getElementById('searchInput');
const filterButtons = document.querySelectorAll('.filter-btn');

let currentFilter = 'all';
let currentSearch = '';

// Function to render cards based on filters
function renderCards() {
    cardsContainer.innerHTML = '';
    
    let filteredAnimals = animals;

    // Filter by category
    if (currentFilter !== 'all') {
        if (currentFilter === 'alphabetical') {
            filteredAnimals = [...animals].sort((a, b) => a.name.localeCompare(b.name));
        } else {
            filteredAnimals = animals.filter(animal => animal.category === currentFilter);
        }
    } else if (currentSearch === '') {
        // If no search, apply alphabetical if that's the filter
        filteredAnimals = animals;
    }

    // Filter by search term
    if (currentSearch) {
        filteredAnimals = filteredAnimals.filter(animal =>
            animal.name.toLowerCase().includes(currentSearch.toLowerCase())
        );
    }

    // Sort alphabetically if needed (for non-alphabetical filters with search)
    if (currentFilter === 'alphabetical') {
        filteredAnimals.sort((a, b) => a.name.localeCompare(b.name));
    }

    // Create cards
    if (filteredAnimals.length === 0) {
        cardsContainer.innerHTML = '<p style="grid-column: 1/-1; text-align: center; color: white; font-size: 1.2em;">No animals found! 🔍</p>';
        return;
    }

    filteredAnimals.forEach((animal, index) => {
        const card = document.createElement('div');
        card.className = 'card';
        card.style.animationDelay = `${index * 0.1}s`;

        card.innerHTML = `
            <div class="card-inner">
                <div class="card-front">
                    <div class="animal-emoji">${animal.emoji}</div>
                    <div class="animal-name">${animal.name}</div>
                </div>
                <div class="card-back">
                    <div class="fun-fact">${animal.fact}</div>
                </div>
            </div>
        `;

        // Add click event to flip the card
        card.addEventListener('click', () => {
            card.classList.toggle('flipped');
        });

        cardsContainer.appendChild(card);
    });
}

// Event listeners for filter buttons
filterButtons.forEach(button => {
    button.addEventListener('click', () => {
        // Remove active class from all buttons
        filterButtons.forEach(btn => btn.classList.remove('active'));
        
        // Add active class to clicked button
        button.classList.add('active');
        
        // Update current filter
        currentFilter = button.getAttribute('data-filter');
        
        // Re-render cards
        renderCards();
    });
});

// Event listener for search input
searchInput.addEventListener('input', (e) => {
    currentSearch = e.target.value;
    renderCards();
});

// Initial render
renderCards();

// ============ CHATBOT FUNCTIONALITY ============

const chatInput = document.getElementById('chatInput');
const sendBtn = document.getElementById('sendBtn');
const chatbotMessages = document.getElementById('chatbotMessages');
const chatbotToggle = document.getElementById('chatbotToggle');
const chatbotContainer = document.getElementById('chatbotContainer');

// Function to create an animal knowledge base for the chatbot
function createAnimalKnowledge() {
    const knowledge = {};
    animals.forEach(animal => {
        knowledge[animal.name.toLowerCase()] = {
            name: animal.name,
            emoji: animal.emoji,
            fact: animal.fact,
            category: animal.category
        };
    });
    return knowledge;
}

const animalKnowledge = createAnimalKnowledge();

// Function to find matching animals from a query
function findMatchingAnimals(query) {
    const lowerQuery = query.toLowerCase();
    return animals.filter(animal =>
        animal.name.toLowerCase().includes(lowerQuery) ||
        animal.fact.toLowerCase().includes(lowerQuery)
    );
}

// Function to generate bot response
function generateBotResponse(userMessage) {
    const query = userMessage.toLowerCase().trim();

    // ============ GREETING & BASIC RESPONSES ============
    if (query.match(/^(hi|hello|hey|greetings|howdy|sup|what's up)/i)) {
        const greetings = [
            "👋 Hi there! Ask me about any of the animals in our flashcards! I know all their fun facts!",
            "🐾 Hello! I'm so excited to help you learn about animals! What would you like to know?",
            "😊 Hey! Welcome! Ask me anything about our adorable animals!"
        ];
        return greetings[Math.floor(Math.random() * greetings.length)];
    }

    if (query.match(/thank|thanks|thx|appreciate/i)) {
        return "🥰 You're welcome! I'm always happy to help! Ask me more about the animals!";
    }

    if (query.match(/bye|goodbye|see you|later|farewell/i)) {
        return "👋 Bye! Come back anytime you want to learn about animals! 🐾";
    }

    // ============ HELP & CAPABILITY QUESTIONS ============
    if (query.match(/^help|what can you|how do i|capabilities|what do you|what are you/i)) {
        return "💬 I can help you with:\n\n📚 **Learn Facts:** Ask about any animal (e.g., 'Tell me about pandas')\n\n🏷️ **By Category:** 'Show me mammals', 'aquatic animals', 'birds', 'reptiles'\n\n🔍 **Search:** 'Which animal is the fastest?', 'What's venomous?'\n\n📊 **Statistics:** 'How many animals?', 'List all animals'\n\n🎯 **Comparisons:** 'Which is bigger, giraffe or panda?'\n\nJust ask away! 🐾";
    }

    // ============ COUNT & LIST QUERIES ============
    if (query.match(/how many|count|total|all animals/i)) {
        return `🐾 We have ${animals.length} adorable animals! They are: ${animals.map(a => a.emoji + ' ' + a.name).join(', ')}`;
    }

    if (query.match(/^list|show all|display all|every animal|all of them/i)) {
        const animalList = animals.map((a, i) => `${i + 1}. ${a.emoji} ${a.name}`).join('\n');
        return `🐾 Here are all ${animals.length} animals:\n\n${animalList}`;
    }

    // ============ CATEGORY-BASED QUERIES ============
    const categoryQueries = [
        { 
            keywords: /mammals?|furry|four legs|warm-blooded/i, 
            category: 'mammals',
            emoji: '🐾'
        },
        { 
            keywords: /birds?|feathers|fly|wings|avian/i, 
            category: 'birds',
            emoji: '🦅'
        },
        { 
            keywords: /aquatic|water|ocean|sea|swim|marine|fish/i, 
            category: 'aquatic',
            emoji: '🌊'
        },
        { 
            keywords: /reptiles?|amphibians?|scales|cold-blooded|frog/i, 
            category: 'reptiles',
            emoji: '🦎'
        }
    ];

    for (let cat of categoryQueries) {
        if (query.match(cat.keywords)) {
            const matching = animals.filter(a => a.category === cat.category);
            if (matching.length > 0) {
                const list = matching.map(a => `${a.emoji} ${a.name}`).join(', ');
                return `${cat.emoji} We have ${matching.length} ${cat.category}:\n\n${list}`;
            }
        }
    }

    // ============ SPECIFIC ANIMAL QUERIES ============
    // Try to find animals mentioned in the query
    const mentionedAnimals = findMatchingAnimals(query);
    if (mentionedAnimals.length > 0) {
        const animal = mentionedAnimals[0];
        return `${animal.emoji} **${animal.name}**\n\n${animal.fact}\n\n📁 Category: ${animal.category.charAt(0).toUpperCase() + animal.category.slice(1)}`;
    }

    // ============ ATTRIBUTE-BASED QUERIES ============
    // Fastest animal
    if (query.match(/fastest|speed|quick|race/i)) {
        const cheetah = animals.find(a => a.name === 'Cheetah');
        if (cheetah && query.match(/cheetah/i)) {
            return `${cheetah.emoji} **Cheetah** is the fastest!\n\n${cheetah.fact}`;
        }
        return "� The **Cheetah** is the fastest land animal! It can reach speeds up to 70 mph!";
    }

    // Biggest/Largest
    if (query.match(/biggest|largest|biggest animal|size|large/i)) {
        const giraffe = animals.find(a => a.name === 'Giraffe');
        return `🦒 The **Giraffe** is one of our biggest animals!\n\n${giraffe.fact}`;
    }

    // Deepest diver
    if (query.match(/deepest|dive|deep|underwater|ocean depth/i)) {
        const seal = animals.find(a => a.name === 'Seal');
        return `� The **Seal** can dive incredibly deep!\n\n${seal.fact}`;
    }

    // Smartest/Intelligent
    if (query.match(/smart|intelligent|clever|intelligent|brain|genius/i)) {
        const dolphin = animals.find(a => a.name === 'Dolphin');
        return `🐬 **Dolphins** are super intelligent!\n\n${dolphin.fact}`;
    }

    // Venomous/Poisonous
    if (query.match(/venomous|poison|toxic|dangerous/i)) {
        const platypus = animals.find(a => a.name === 'Platypus');
        return `🦆 The **Platypus** is one of the few venomous mammals!\n\n${platypus.fact}`;
    }

    // Sleep/Rest
    if (query.match(/sleep|rest|tired|nap|sleepy/i)) {
        const koala = animals.find(a => a.name === 'Koala');
        return `🐨 The **Koala** sleeps more than any other animal!\n\n${koala.fact}`;
    }

    // Regeneration/Healing
    if (query.match(/regenerate|regrow|heal|restore|repair/i)) {
        const axolotl = animals.find(a => a.name === 'Axolotl');
        return `🦎 The **Axolotl** has amazing regeneration powers!\n\n${axolotl.fact}`;
    }

    // Cute/Adorable
    if (query.match(/cute|adorable|sweet|pretty|beautiful|lovely/i)) {
        const cute = animals[Math.floor(Math.random() * animals.length)];
        return `${cute.emoji} They're all adorable! But ${cute.name} is especially cute!\n\n${cute.fact}`;
    }

    // Color/Appearance
    if (query.match(/pink|color|appearance|look|what do/i)) {
        const flamingo = animals.find(a => a.name === 'Flamingo');
        if (query.match(/flamingo|pink/i)) {
            return `🦩 **Flamingos** are pink!\n\n${flamingo.fact}`;
        }
    }

    // ============ COMPARISON QUERIES ============
    if (query.match(/vs|versus|compare|which is|who is|bigger|smaller|faster/i)) {
        // Panda vs Red Panda
        if (query.match(/panda.*red|red.*panda/i)) {
            const panda = animals.find(a => a.name === 'Panda');
            const redPanda = animals.find(a => a.name === 'Red Panda');
            return `� vs 🐼\n\n**Panda:** ${panda.fact}\n\n**Red Panda:** ${redPanda.fact}`;
        }

        // Giraffe vs other animals
        if (query.match(/giraffe/i)) {
            const giraffe = animals.find(a => a.name === 'Giraffe');
            return `🦒 **Giraffe** is one of the tallest!\n\n${giraffe.fact}`;
        }

        // Cheetah comparisons
        if (query.match(/cheetah/i)) {
            const cheetah = animals.find(a => a.name === 'Cheetah');
            return `🐆 **Cheetah** is incredibly fast!\n\n${cheetah.fact}`;
        }
    }

    // ============ BEHAVIOR QUERIES ============
    if (query.match(/hold.*hand|holding hands|affectionate|cute behavior/i)) {
        const otter = animals.find(a => a.name === 'Otter');
        return `🦦 This is so sweet!\n\n${otter.fact}`;
    }

    if (query.match(/play|game|fun|activity/i)) {
        return "🐾 All animals are fun to learn about! Pick any of them and discover their amazing facts! Which one interests you?";
    }

    if (query.match(/habitat|live|where|home|environment/i)) {
        const highlighted = animals.slice(0, 3);
        return `🌍 Our animals live in different habitats!\n\n${highlighted.map(a => `${a.emoji} ${a.name} - ${a.category}`).join('\n')}`;
    }

    // ============ RANDOM FACTS ============
    if (query.match(/random|surprise|fun fact|tell me something|interesting|cool/i)) {
        const random = animals[Math.floor(Math.random() * animals.length)];
        return `🎲 Here's a random cool fact!\n\n${random.emoji} **${random.name}**\n${random.fact}`;
    }

    // ============ QUESTION PATTERNS ============
    if (query.match(/can|do|does|can they|can it/i)) {
        // Can sleep with eyes open
        if (query.match(/sleep.*eye|eye.*open/i)) {
            const bunny = animals.find(a => a.name === 'Bunny');
            return `� **Rabbits** can sleep with their eyes open!\n\n${bunny.fact}`;
        }

        // Can change color
        if (query.match(/change.*color|color.*change/i)) {
            const octopus = animals.find(a => a.name === 'Octopus');
            return `🐙 **Octopuses** can change color instantly!\n\n${octopus.fact}`;
        }

        // Can see behind
        if (query.match(/see.*behind|behind.*see/i)) {
            const bunny = animals.find(a => a.name === 'Bunny');
            return `🐰 **Rabbits** can see behind them without turning!\n\n${bunny.fact}`;
        }

        // Can swim/dive
        if (query.match(/swim|dive|water/i)) {
            const penguin = animals.find(a => a.name === 'Penguin');
            return `🐧 **Penguins** are amazing swimmers!\n\n${penguin.fact}`;
        }
    }

    // ============ KNOWLEDGE GAPS - SUGGEST HELP ============
    if (userMessage.length < 3) {
        return "🤔 Your message is too short! Ask me something more specific about the animals! Type 'help' for ideas!";
    }

    // Default response with suggestions
    const suggestions = [
        "Try asking 'Tell me about pandas'",
        "Ask 'Which animal is fastest?'",
        "Say 'Show me aquatic animals'",
        "Try 'Random fact'"
    ];
    const randomSuggestion = suggestions[Math.floor(Math.random() * suggestions.length)];
    return `🤔 I'm not quite sure about that! ${randomSuggestion}\n\nOr type 'help' to see all the things I can do! 🐾`;
}

// Function to send message
function sendMessage() {
    const message = chatInput.value.trim();
    if (!message) return;

    // Add user message
    addChatMessage(message, 'user');
    chatInput.value = '';

    // Generate and add bot response
    setTimeout(() => {
        const botResponse = generateBotResponse(message);
        addChatMessage(botResponse, 'bot');
    }, 500);
}

// Function to add message to chat
function addChatMessage(message, sender) {
    const messageDiv = document.createElement('div');
    messageDiv.className = `chat-message ${sender}-message`;

    const messagePara = document.createElement('p');
    messagePara.innerHTML = message;

    messageDiv.appendChild(messagePara);
    chatbotMessages.appendChild(messageDiv);

    // Scroll to bottom
    chatbotMessages.scrollTop = chatbotMessages.scrollHeight;
}

// Event listeners for chatbot
sendBtn.addEventListener('click', sendMessage);
chatInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        sendMessage();
    }
});

// Chatbot toggle minimize/maximize
chatbotToggle.addEventListener('click', () => {
    chatbotContainer.classList.toggle('minimized');
    chatbotToggle.textContent = chatbotContainer.classList.contains('minimized') ? '+' : '−';
});
