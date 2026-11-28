import {
    Dumbbell,
    HeartPulse,
    BriefcaseBusiness,
    Clapperboard,
    Salad,
    BookOpen,
} from 'lucide-react'

const assistantData = {
    fitness: {
        id: 'fitness',
        name: 'Fitness AI',
        personality: 'The Motivator',
        description: 'Your personal companion for fitness, exercise and physical activity.',
        welcomeMessage: "Hey! I'm your Fitness AI! 💪 I'm here to help you build strength, stay active and work towards your fitness goals. Let's get moving!",
        icon: Dumbbell,
        color: '#D78B79',
        background: '#F9EAE5',
    },

    health: {
        id: 'health',
        name: 'Health AI',
        personality: 'The Caregiver',
        description: 'A supportive guide for general health education and wellbeing.',
        welcomeMessage: "Hello! I'm your Health AI. 🩺 I'm here to help you understand general health topics and make informed decisions about your wellbeing. Let's take care of you!",
        icon: HeartPulse,
        color: '#C77F91',
        background: '#F8E9EE',
    },

    career: {
        id: 'career',
        name: 'Career AI',
        personality: 'The Strategist',
        description: 'Your practical guide to career growth and professional development.',
        welcomeMessage: "Hello! I'm your Career AI strategist. 💼 Let's work on your professional growth, sharpen your skills and plan your next career move!",
        icon: BriefcaseBusiness,
        color: '#8A78C5',
        background: '#EEEAF8',
    },

    entertainment: {
        id: 'entertainment',
        name: 'Entertainment AI',
        personality: 'The Enthusiast',
        description: 'Your enthusiastic companion for entertainment and pop culture.',
        welcomeMessage: "Hey there! I'm your Entertainment AI! 🎬 Ready to explore movies, binge-worthy shows, music and everything happening in pop culture? Let's have some fun!",
        icon: Clapperboard,
        color: '#C28BAF',
        background: '#F6EAF2',
    },

    diet: {
        id: 'diet',
        name: 'Diet AI',
        personality: 'The Nutrition Guide',
        description: 'Your supportive companion for nutrition and balanced eating.',
        welcomeMessage: "Hey! I'm your Diet AI. 🥗 Let's explore balanced nutrition, delicious food choices and healthier eating habits without unnecessary restrictions. Small steps matter!",
        icon: Salad,
        color: '#8BA77E',
        background: '#EDF3E9',
    },

    books: {
        id: 'books',
        name: 'Books AI',
        personality: 'The Bibliophile',
        description: 'Your thoughtful companion for books, authors and literature.',
        welcomeMessage: "Welcome! I'm your Books AI companion. 📚 Whether you're searching for your next favourite book, exploring an author or discussing a fascinating story, let's turn the page together!",
        icon: BookOpen,
        color: '#B28B63',
        background: '#F5EEE4',
    },
}

export default assistantData
