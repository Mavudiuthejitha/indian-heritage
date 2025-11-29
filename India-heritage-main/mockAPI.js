// Mock API Data for Indian Heritage Explorer

const MockAPI = {
    // Monument and Heritage Sites Data
    monuments: [
        {
            id: 1,
            name: "Taj Mahal",
            location: "Agra, Uttar Pradesh",
            state: "Uttar Pradesh",
            category: "Monument",
            period: "Mughal Era",
            yearBuilt: "1632-1653",
            description: "An ivory-white marble mausoleum built by Mughal Emperor Shah Jahan in memory of his wife Mumtaz Mahal. It is widely recognized as the jewel of Muslim art in India and one of the universally admired masterpieces of the world's heritage.",
            longDescription: "The Taj Mahal is an immense mausoleum of white marble, built between 1632 and 1653 by order of the Mughal emperor Shah Jahan in memory of his favorite wife, Mumtaz Mahal. The building complex incorporates Persian, Islamic, and Indian architectural styles. The central dome is 35 meters high and is surrounded by four smaller domes. Four minarets frame the tomb, one at each corner of the plinth facing the chamfered corners.",
            image: "https://images.unsplash.com/photo-1564507592333-c60657eea523",
            tags: ["UNESCO World Heritage", "Mughal Architecture", "Wonder of the World"],
            significance: "Symbol of eternal love and architectural masterpiece",
            architect: "Ustad Ahmad Lahauri",
            touristInfo: {
                bestTime: "October to March",
                timings: "6:00 AM to 6:30 PM (Closed on Fridays)",
                entryFee: "₹250 for Indians, ₹1000 for Foreigners"
            }
        },
        {
            id: 2,
            name: "Red Fort",
            location: "Delhi",
            state: "Delhi",
            category: "Fort",
            period: "Mughal Era",
            yearBuilt: "1638-1648",
            description: "A historic fort that served as the main residence of the Mughal Emperors. Its walls extend over 2.5 km and vary in height from 16 meters on the river side to 33 meters on the city side.",
            longDescription: "The Red Fort was the residence of the Mughal emperor for nearly 200 years, until 1857. It is located in the center of Delhi and houses a number of museums. Every year on India's Independence Day (15 August), the Prime Minister hoists the Indian flag at the main gate of the fort and delivers a nationally broadcast speech from its ramparts.",
            image: "https://images.unsplash.com/photo-1587474260584-136574528ed5",
            tags: ["UNESCO World Heritage", "Mughal Architecture", "Historical Fort"],
            significance: "Symbol of India's sovereignty and independence",
            architect: "Ustad Ahmad Lahauri",
            touristInfo: {
                bestTime: "October to March",
                timings: "9:30 AM to 4:30 PM (Closed on Mondays)",
                entryFee: "₹35 for Indians, ₹500 for Foreigners"
            }
        },
        {
            id: 3,
            name: "Qutub Minar",
            location: "Delhi",
            state: "Delhi",
            category: "Monument",
            period: "Delhi Sultanate",
            yearBuilt: "1192-1220",
            description: "A 73-meter tall tapering tower of five storeys, built with red sandstone and marble. It is the tallest brick minaret in the world and an important example of Indo-Islamic architecture.",
            longDescription: "The Qutub Minar is a UNESCO World Heritage Site and one of the most visited places in Delhi. The tower is divided into five distinct storeys, each marked by a projecting balcony and tapers from a 15 meter diameter at the base to just 2.5 meters at the top. The first three storeys are made of red sandstone and the fourth and fifth storeys are of marble and sandstone.",
            image: "https://images.unsplash.com/photo-1586476449556-791404607843",
            tags: ["UNESCO World Heritage", "Indo-Islamic Architecture", "Historical Tower"],
            significance: "Tallest brick minaret in the world",
            architect: "Qutub-ud-din Aibak",
            touristInfo: {
                bestTime: "October to March",
                timings: "7:00 AM to 5:00 PM",
                entryFee: "₹30 for Indians, ₹500 for Foreigners"
            }
        },
        {
            id: 4,
            name: "Hawa Mahal",
            location: "Jaipur, Rajasthan",
            state: "Rajasthan",
            category: "Palace",
            period: "Rajput Era",
            yearBuilt: "1799",
            description: "A palace constructed of red and pink sandstone, known for its unique five-storey exterior resembling a honeycomb with 953 small windows called jharokhas.",
            longDescription: "The Hawa Mahal (Palace of Winds) was built in 1799 by Maharaja Sawai Pratap Singh. The structure was designed by architect Lal Chand Ustad. Its unique five-storey exterior is akin to a honeycomb with its 953 small windows called jharokhas decorated with intricate latticework. The original intention was to allow royal ladies to observe everyday life and festivals celebrated in the street below without being seen.",
            image: "https://images.unsplash.com/photo-1599661046289-e31897846e41",
            tags: ["Rajput Architecture", "Pink City", "Historical Palace"],
            significance: "Unique architectural design allowing ventilation and privacy",
            architect: "Lal Chand Ustad",
            touristInfo: {
                bestTime: "October to March",
                timings: "9:00 AM to 5:00 PM",
                entryFee: "₹50 for Indians, ₹200 for Foreigners"
            }
        },
        {
            id: 5,
            name: "Gateway of India",
            location: "Mumbai, Maharashtra",
            state: "Maharashtra",
            category: "Monument",
            period: "British Era",
            yearBuilt: "1924",
            description: "An arch-monument built during the 20th century in Mumbai. The monument was erected to commemorate the landing of King George V and Queen Mary at Apollo Bunder.",
            longDescription: "The Gateway of India is located on the waterfront at Apollo Bunder area at the end of Chhatrapati Shivaji Marg in South Mumbai. The structure is a basalt arch, 26 metres high. The final design of George Wittet was sanctioned in 1914 and the construction was completed in 1924. The monument has been built in the Indo-Saracenic style, incorporating elements of 16th-century Gujarati architecture.",
            image: "https://images.unsplash.com/photo-1566552881560-0be862a7c445",
            tags: ["Colonial Architecture", "Iconic Landmark", "Mumbai Heritage"],
            significance: "Symbol of Mumbai and colonial heritage",
            architect: "George Wittet",
            touristInfo: {
                bestTime: "October to February",
                timings: "Open 24 hours",
                entryFee: "Free"
            }
        },
        {
            id: 6,
            name: "Mysore Palace",
            location: "Mysore, Karnataka",
            state: "Karnataka",
            category: "Palace",
            period: "Wodeyar Dynasty",
            yearBuilt: "1897-1912",
            description: "A historical palace and royal residence. It is the official residence of the Wadiyar dynasty and was the seat of the Kingdom of Mysore.",
            longDescription: "Mysore Palace is a three-storied stone structure with marble domes and a 145-foot five-storied tower. The palace is surrounded by a large garden. The architectural style is commonly described as Indo-Saracenic, and blends together Hindu, Muslim, Rajput, and Gothic styles. It is now one of the most famous tourist attractions in India after the Taj Mahal.",
            image: "https://images.unsplash.com/photo-1582510003544-4d00b7f74220",
            tags: ["Royal Palace", "Indo-Saracenic Architecture", "Cultural Heritage"],
            significance: "One of India's most visited monuments",
            architect: "Lord Henry Irwin",
            touristInfo: {
                bestTime: "October to February",
                timings: "10:00 AM to 5:30 PM",
                entryFee: "₹70 for Indians, ₹200 for Foreigners"
            }
        },
        {
            id: 7,
            name: "Victoria Memorial",
            location: "Kolkata, West Bengal",
            state: "West Bengal",
            category: "Memorial",
            period: "British Era",
            yearBuilt: "1906-1921",
            description: "A large marble building dedicated to the memory of Queen Victoria. It currently serves as a museum and tourist destination.",
            longDescription: "The Victoria Memorial is a large marble building in Kolkata, which was built between 1906 and 1921. It is dedicated to the memory of Queen Victoria and is now a museum and tourist destination. The memorial lies on the Maidan (grounds) along the banks of the Hooghly River. The building is 338 feet by 228 feet and rises to a height of 184 feet.",
            image: "https://images.unsplash.com/photo-1609920658906-8223bd289001",
            tags: ["Colonial Architecture", "Museum", "Historical Memorial"],
            significance: "Museum housing British colonial artifacts and Indian art",
            architect: "William Emerson",
            touristInfo: {
                bestTime: "October to March",
                timings: "10:00 AM to 6:00 PM (Closed on Mondays)",
                entryFee: "₹30 for Indians, ₹500 for Foreigners"
            }
        },
        {
            id: 8,
            name: "Konark Sun Temple",
            location: "Konark, Odisha",
            state: "Odisha",
            category: "Temple",
            period: "Medieval Period",
            yearBuilt: "1250",
            description: "A 13th-century Sun Temple at Konark. The temple is designed in the shape of a massive chariot with elaborately carved stone wheels, pillars and walls.",
            longDescription: "The Konark Sun Temple is dedicated to the Hindu Sun God Surya. The temple was built around 1250 CE by King Narasimhadeva I of the Eastern Ganga Dynasty. The temple is designed in the shape of a colossal chariot with 24 wheels and is heavily decorated with symbolic stone carvings and led by a team of seven horses.",
            image: "https://images.unsplash.com/photo-1609137144813-7d9921338f24",
            tags: ["UNESCO World Heritage", "Hindu Temple", "Ancient Architecture"],
            significance: "Architectural marvel representing Sun God's chariot",
            architect: "King Narasimhadeva I",
            touristInfo: {
                bestTime: "October to February",
                timings: "6:00 AM to 8:00 PM",
                entryFee: "₹40 for Indians, ₹600 for Foreigners"
            }
        }
    ],

    // Cultural Content
    culturalContent: [
        {
            id: 1,
            title: "Classical Indian Dance Forms",
            category: "Dance",
            description: "India has eight classical dance forms recognized by the Sangeet Natak Akademi: Bharatanatyam, Kathak, Kathakali, Kuchipudi, Manipuri, Mohiniyattam, Odissi, and Sattriya.",
            content: "Each classical dance form has its own unique style, technique, and regional origin. These dance forms are not just performing arts but are deeply rooted in Indian mythology, spirituality, and cultural traditions. They combine elements of music, rhythm, expression, and storytelling.",
            image: "https://images.unsplash.com/photo-1604186837056-8e7c2867b6f2",
            tags: ["Dance", "Classical Arts", "Cultural Tradition"]
        },
        {
            id: 2,
            title: "Indian Festival Traditions",
            category: "Festivals",
            description: "India celebrates numerous festivals throughout the year, each with its own significance, rituals, and cultural importance.",
            content: "Festivals like Diwali (Festival of Lights), Holi (Festival of Colors), Eid, Christmas, Durga Puja, and Pongal are celebrated with great enthusiasm across the country. These festivals bring communities together and showcase India's rich cultural diversity.",
            image: "https://images.unsplash.com/photo-1609137144813-7d9921338f24",
            tags: ["Festivals", "Traditions", "Cultural Celebrations"]
        },
        {
            id: 3,
            title: "Traditional Indian Cuisine",
            category: "Cuisine",
            description: "Indian cuisine is characterized by its use of various spices, herbs, vegetables, and fruits. It varies significantly from region to region.",
            content: "From North Indian curries and tandoori dishes to South Indian dosas and idlis, from Gujarati thalis to Bengali sweets, Indian cuisine offers an incredible variety of flavors and cooking techniques. Each region has its signature dishes influenced by geography, climate, and cultural history.",
            image: "https://images.unsplash.com/photo-1585937421612-70a008356fbe",
            tags: ["Cuisine", "Food Culture", "Regional Diversity"]
        },
        {
            id: 4,
            title: "Indian Traditional Textiles",
            category: "Arts & Crafts",
            description: "India has a rich tradition of textile arts including silk weaving, cotton printing, and embroidery techniques.",
            content: "Famous textiles include Banarasi silk, Kanjivaram silk, Pashmina shawls, Bandhani, Ikat, and Chikankari. Each region specializes in different techniques passed down through generations, making Indian textiles renowned worldwide.",
            image: "https://images.unsplash.com/photo-1610701596007-11502861dcfa",
            tags: ["Textiles", "Handicrafts", "Traditional Arts"]
        }
    ],

    // Quiz Questions
    quizzes: [
        {
            id: 1,
            title: "Test Your Knowledge: Indian Monuments",
            category: "Monuments",
            difficulty: "Medium",
            questions: [
                {
                    id: 1,
                    question: "Who built the Taj Mahal?",
                    options: [
                        "Akbar",
                        "Shah Jahan",
                        "Aurangzeb",
                        "Humayun"
                    ],
                    correctAnswer: 1,
                    explanation: "Shah Jahan built the Taj Mahal in memory of his beloved wife Mumtaz Mahal between 1632 and 1653."
                },
                {
                    id: 2,
                    question: "Which monument is known as the 'Palace of Winds'?",
                    options: [
                        "City Palace",
                        "Hawa Mahal",
                        "Amber Fort",
                        "Jal Mahal"
                    ],
                    correctAnswer: 1,
                    explanation: "Hawa Mahal in Jaipur is known as the 'Palace of Winds' due to its unique architecture with 953 windows designed for ventilation."
                },
                {
                    id: 3,
                    question: "In which city is the Gateway of India located?",
                    options: [
                        "Delhi",
                        "Kolkata",
                        "Mumbai",
                        "Chennai"
                    ],
                    correctAnswer: 2,
                    explanation: "The Gateway of India is an iconic monument located in Mumbai, Maharashtra, overlooking the Arabian Sea."
                },
                {
                    id: 4,
                    question: "Which temple is designed in the shape of a chariot?",
                    options: [
                        "Meenakshi Temple",
                        "Golden Temple",
                        "Konark Sun Temple",
                        "Brihadeeswarar Temple"
                    ],
                    correctAnswer: 2,
                    explanation: "The Konark Sun Temple in Odisha is designed in the shape of a massive chariot with 24 stone wheels, dedicated to the Sun God Surya."
                },
                {
                    id: 5,
                    question: "What is the height of Qutub Minar?",
                    options: [
                        "73 meters",
                        "53 meters",
                        "93 meters",
                        "63 meters"
                    ],
                    correctAnswer: 0,
                    explanation: "Qutub Minar stands at 73 meters tall, making it the tallest brick minaret in the world."
                }
            ]
        },
        {
            id: 2,
            title: "Indian Culture and Heritage Quiz",
            category: "Culture",
            difficulty: "Easy",
            questions: [
                {
                    id: 1,
                    question: "How many classical dance forms are recognized in India?",
                    options: [
                        "Six",
                        "Seven",
                        "Eight",
                        "Nine"
                    ],
                    correctAnswer: 2,
                    explanation: "India has eight classical dance forms: Bharatanatyam, Kathak, Kathakali, Kuchipudi, Manipuri, Mohiniyattam, Odissi, and Sattriya."
                },
                {
                    id: 2,
                    question: "Which festival is known as the 'Festival of Lights'?",
                    options: [
                        "Holi",
                        "Diwali",
                        "Navratri",
                        "Dussehra"
                    ],
                    correctAnswer: 1,
                    explanation: "Diwali is known as the Festival of Lights and is one of the most important Hindu festivals celebrated across India."
                },
                {
                    id: 3,
                    question: "Which state is famous for Kathakali dance?",
                    options: [
                        "Tamil Nadu",
                        "Karnataka",
                        "Kerala",
                        "Andhra Pradesh"
                    ],
                    correctAnswer: 2,
                    explanation: "Kathakali is a classical dance form that originated in Kerala and is known for its elaborate costumes and dramatic storytelling."
                }
            ]
        }
    ],

    // Discussion Forums
    discussions: [
        {
            id: 1,
            title: "What's your favorite monument in India and why?",
            author: "Priya Sharma",
            authorRole: "enthusiast",
            content: "I recently visited the Taj Mahal and was absolutely mesmerized by its beauty. The intricate marble work and the love story behind it make it so special. What's your favorite monument?",
            timestamp: "2 hours ago",
            likes: 15,
            replies: 8,
            category: "Monuments"
        },
        {
            id: 2,
            title: "Best time to visit Rajasthan forts?",
            author: "Amit Kumar",
            authorRole: "enthusiast",
            content: "Planning a trip to visit the forts in Rajasthan. When is the best time to go? Also, which forts should I not miss?",
            timestamp: "5 hours ago",
            likes: 8,
            replies: 12,
            category: "Travel"
        },
        {
            id: 3,
            title: "Discussion: Preserving India's heritage sites",
            author: "Dr. Meera Nair",
            authorRole: "creator",
            content: "With increasing tourism and urbanization, how can we better preserve our historical monuments? Let's discuss sustainable tourism practices and conservation efforts.",
            timestamp: "1 day ago",
            likes: 42,
            replies: 25,
            category: "Conservation"
        },
        {
            id: 4,
            title: "Virtual tours: Are they effective for education?",
            author: "Rajesh Verma",
            authorRole: "guide",
            content: "As a tour guide, I've started conducting virtual tours. What are your thoughts on virtual tours compared to physical visits? Can they be equally educational?",
            timestamp: "3 days ago",
            likes: 28,
            replies: 18,
            category: "Education"
        }
    ],

    // Virtual Tours
    virtualTours: [
        {
            id: 1,
            monumentId: 1,
            monumentName: "Taj Mahal",
            scenes: [
                {
                    id: 1,
                    name: "Main Entrance",
                    description: "The grand entrance gate (Darwaza-i-rauza) made of red sandstone",
                    image: "https://images.unsplash.com/photo-1564507592333-c60657eea523",
                    hotspots: [
                        { x: 30, y: 50, title: "Calligraphy", info: "Beautiful Islamic calligraphy adorns the entrance" },
                        { x: 70, y: 60, title: "Gardens", info: "Charbagh - a Mughal garden in four parts" }
                    ]
                },
                {
                    id: 2,
                    name: "Main Mausoleum",
                    description: "The iconic white marble mausoleum with its central dome",
                    image: "https://images.unsplash.com/photo-1548013146-72479768bada",
                    hotspots: [
                        { x: 50, y: 40, title: "Central Dome", info: "The main dome is 35 meters high" },
                        { x: 20, y: 70, title: "Minaret", info: "Four minarets frame the tomb" }
                    ]
                }
            ],
            guide: "Rajesh Kumar",
            duration: "45 minutes",
            rating: 4.8
        },
        {
            id: 2,
            monumentId: 2,
            monumentName: "Red Fort",
            scenes: [
                {
                    id: 1,
                    name: "Lahori Gate",
                    description: "The main entrance to the Red Fort",
                    image: "https://images.unsplash.com/photo-1587474260584-136574528ed5",
                    hotspots: [
                        { x: 50, y: 50, title: "Main Gate", info: "Named after the city of Lahore" }
                    ]
                },
                {
                    id: 2,
                    name: "Diwan-i-Aam",
                    description: "Hall of Public Audience",
                    image: "https://images.unsplash.com/photo-1599661046289-e31897846e41",
                    hotspots: [
                        { x: 50, y: 50, title: "Throne", info: "Where the emperor met common people" }
                    ]
                }
            ],
            guide: "Anita Desai",
            duration: "60 minutes",
            rating: 4.6
        }
    ],

    // Users (Mock Authentication Data)
    users: [
        {
            id: 1,
            name: "Admin User",
            email: "admin@heritage.com",
            password: "admin123",
            role: "admin"
        },
        {
            id: 2,
            name: "Cultural Enthusiast",
            email: "enthusiast@heritage.com",
            password: "user123",
            role: "enthusiast"
        },
        {
            id: 3,
            name: "Content Creator",
            email: "creator@heritage.com",
            password: "creator123",
            role: "creator"
        },
        {
            id: 4,
            name: "Tour Guide",
            email: "guide@heritage.com",
            password: "guide123",
            role: "guide"
        }
    ]
};

// Mock API Functions
const API = {
    // Authentication
    login: (email, password) => {
        const user = MockAPI.users.find(u => u.email === email && u.password === password);
        if (user) {
            return {
                success: true,
                token: btoa(JSON.stringify({ id: user.id, email: user.email, role: user.role })),
                user: { id: user.id, name: user.name, email: user.email, role: user.role }
            };
        }
        return { success: false, message: "Invalid credentials" };
    },

    register: (name, email, password, role) => {
        const existingUser = MockAPI.users.find(u => u.email === email);
        if (existingUser) {
            return { success: false, message: "Email already exists" };
        }
        const newUser = {
            id: MockAPI.users.length + 1,
            name,
            email,
            password,
            role
        };
        MockAPI.users.push(newUser);
        return {
            success: true,
            token: btoa(JSON.stringify({ id: newUser.id, email: newUser.email, role: newUser.role })),
            user: { id: newUser.id, name: newUser.name, email: newUser.email, role: newUser.role }
        };
    },

    // Monuments
    getMonuments: (filter = {}) => {
        let monuments = [...MockAPI.monuments];
        if (filter.state) {
            monuments = monuments.filter(m => m.state === filter.state);
        }
        if (filter.category) {
            monuments = monuments.filter(m => m.category === filter.category);
        }
        if (filter.search) {
            monuments = monuments.filter(m =>
                m.name.toLowerCase().includes(filter.search.toLowerCase()) ||
                m.description.toLowerCase().includes(filter.search.toLowerCase())
            );
        }
        return monuments;
    },

    getMonumentById: (id) => {
        return MockAPI.monuments.find(m => m.id === parseInt(id));
    },

    addMonument: (monument) => {
        const newMonument = {
            id: MockAPI.monuments.length + 1,
            ...monument
        };
        MockAPI.monuments.push(newMonument);
        return newMonument;
    },

    updateMonument: (id, updates) => {
        const index = MockAPI.monuments.findIndex(m => m.id === parseInt(id));
        if (index !== -1) {
            MockAPI.monuments[index] = { ...MockAPI.monuments[index], ...updates };
            return MockAPI.monuments[index];
        }
        return null;
    },

    deleteMonument: (id) => {
        const index = MockAPI.monuments.findIndex(m => m.id === parseInt(id));
        if (index !== -1) {
            MockAPI.monuments.splice(index, 1);
            return true;
        }
        return false;
    },

    // Cultural Content
    getCulturalContent: () => MockAPI.culturalContent,

    addCulturalContent: (content) => {
        const newContent = {
            id: MockAPI.culturalContent.length + 1,
            ...content
        };
        MockAPI.culturalContent.push(newContent);
        return newContent;
    },

    // Quizzes
    getQuizzes: () => MockAPI.quizzes,
    getQuizById: (id) => MockAPI.quizzes.find(q => q.id === parseInt(id)),

    // Discussions
    getDiscussions: () => MockAPI.discussions,

    addDiscussion: (discussion) => {
        const newDiscussion = {
            id: MockAPI.discussions.length + 1,
            timestamp: "Just now",
            likes: 0,
            replies: 0,
            ...discussion
        };
        MockAPI.discussions.unshift(newDiscussion);
        return newDiscussion;
    },

    // Virtual Tours
    getVirtualTours: () => MockAPI.virtualTours,
    getVirtualTourById: (id) => MockAPI.virtualTours.find(t => t.id === parseInt(id)),

    // Stats
    getStats: () => ({
        totalMonuments: MockAPI.monuments.length,
        totalUsers: MockAPI.users.length,
        totalTours: MockAPI.virtualTours.length,
        totalDiscussions: MockAPI.discussions.length,
        totalContent: MockAPI.culturalContent.length,
        totalQuizzes: MockAPI.quizzes.length
    })
};
