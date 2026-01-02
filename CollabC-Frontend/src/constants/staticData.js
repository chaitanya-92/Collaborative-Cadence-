/**
 * Static Data Constants
 * Used when backend is not connected (VITE_USE_MOCKS=true or no backend URL)
 * This provides realistic sample data for development and testing
 */

// User roles
export const USER_ROLES = {
  USER: "user",
  ARTIST: "artist",
  PRODUCER: "producer",
  LYRICIST: "lyricist",
};

// Artists data
export const STATIC_ARTISTS = [
  {
    id: 1,
    name: "Ava Rivers",
    email: "ava.rivers@collabc.com",
    genre: "Pop",
    type: "Singer & Songwriter",
    profilePhoto: "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=400&q=80",
    bio: "Award-winning pop artist with 5+ years of experience",
    followers: 12500,
    following: 320,
    verified: true,
  },
  {
    id: 2,
    name: "Noah Hale",
    email: "noah.hale@collabc.com",
    genre: "Hip-Hop",
    type: "Rapper",
    profilePhoto: "https://images.unsplash.com/photo-1600180758890-6d8e4f9b29df?auto=format&fit=crop&w=400&q=80",
    bio: "Hip-hop producer and rapper from the streets",
    followers: 8900,
    following: 150,
    verified: true,
  },
  {
    id: 3,
    name: "Luna Sky",
    email: "luna.sky@collabc.com",
    genre: "Electronic",
    type: "DJ / Performer",
    profilePhoto: "https://images.unsplash.com/photo-1544723795-3fb6469f5b39?auto=format&fit=crop&w=400&q=80",
    bio: "Electronic music producer and DJ",
    followers: 15200,
    following: 450,
    verified: true,
  },
  {
    id: 4,
    name: "Milo Reed",
    email: "milo.reed@collabc.com",
    genre: "Indie",
    type: "Guitarist",
    profilePhoto: "https://images.unsplash.com/photo-1600185365483-26d7d3c9f37a?auto=format&fit=crop&w=400&q=80",
    bio: "Indie rock guitarist and songwriter",
    followers: 6800,
    following: 280,
    verified: false,
  },
  {
    id: 5,
    name: "Emma Brown",
    email: "emma.brown@collabc.com",
    genre: "R&B",
    type: "Singer & Songwriter",
    profilePhoto: "https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?auto=format&fit=crop&w=400&q=80",
    bio: "Soulful R&B vocalist",
    followers: 11200,
    following: 380,
    verified: true,
  },
  {
    id: 6,
    name: "Liam Davis",
    email: "liam.davis@collabc.com",
    genre: "Rock",
    type: "Sound Engineer",
    profilePhoto: "https://images.unsplash.com/photo-1511367461989-f85a21fda167?auto=format&fit=crop&w=400&q=80",
    bio: "Professional sound engineer and producer",
    followers: 5400,
    following: 120,
    verified: false,
  },
];

// Beats data
export const STATIC_BEATS = [
  {
    id: 1,
    title: "Midnight Groove",
    bpm: 90,
    producer: "BeatSmith",
    producerId: 2,
    genre: "Hip-Hop",
    image: "/src/assets/beat-thumbnails/btthmb1.jpeg",
    audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3",
    price: 29.99,
    duration: 180,
    tags: ["chill", "vibe", "night"],
    createdAt: "2024-01-15T10:00:00Z",
    plays: 1250,
    likes: 89,
  },
  {
    id: 2,
    title: "Sunrise Bounce",
    bpm: 100,
    producer: "TempoPro",
    producerId: 3,
    genre: "Electronic",
    image: "/src/assets/beat-thumbnails/btthmb2.jpeg",
    audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3",
    price: 34.99,
    duration: 195,
    tags: ["energetic", "uplifting", "morning"],
    createdAt: "2024-01-20T14:30:00Z",
    plays: 2100,
    likes: 156,
  },
  {
    id: 3,
    title: "Urban Flow",
    bpm: 85,
    producer: "Noah Hale",
    producerId: 2,
    genre: "Hip-Hop",
    image: "/src/assets/beat-thumbnails/bthmb3.jpeg",
    audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3",
    price: 39.99,
    duration: 210,
    tags: ["urban", "trap", "hard"],
    createdAt: "2024-02-01T09:15:00Z",
    plays: 890,
    likes: 67,
  },
  {
    id: 4,
    title: "Dreamy Nights",
    bpm: 75,
    producer: "Luna Sky",
    producerId: 3,
    genre: "Electronic",
    image: "/src/assets/beat-thumbnails/btthmb4.jpeg",
    audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-4.mp3",
    price: 27.99,
    duration: 240,
    tags: ["ambient", "dreamy", "chill"],
    createdAt: "2024-02-10T16:45:00Z",
    plays: 1750,
    likes: 134,
  },
];

// Lyrics data
export const STATIC_LYRICS = [
  {
    id: 1,
    title: "Lost in Sound",
    artist: "Ava Rivers",
    artistId: 1,
    description: "A dreamy chorus about being lost in the music. This piece captures the essence of losing yourself in the rhythm and melody, where time stands still and only the music matters.",
    content: `Lost in sound, I'm floating free
    Every note is calling me
    In this moment, I am found
    Where the music knows no bounds
    
    Rhythm takes me by the hand
    Through a world I understand
    Melodies that never end
    In this song, my soul will mend`,
    genre: "Pop",
    mood: "Dreamy",
    language: "English",
    createdAt: "2024-01-12T08:00:00Z",
    views: 890,
    likes: 45,
  },
  {
    id: 2,
    title: "City Lights",
    artist: "Noah Hale",
    artistId: 2,
    description: "An energetic verse about late nights and bright lights. This track tells the story of urban life, where the city never sleeps and dreams are made under neon skies.",
    content: `City lights, they never sleep
    In these streets, my soul runs deep
    Neon dreams and midnight calls
    Where ambition never falls
    
    Concrete jungle, I'm alive
    In this hustle, I will thrive
    Every corner tells a tale
    In this city, I won't fail`,
    genre: "Hip-Hop",
    mood: "Energetic",
    language: "English",
    createdAt: "2024-01-18T12:30:00Z",
    views: 1200,
    likes: 78,
  },
  {
    id: 3,
    title: "Electric Dreams",
    artist: "Luna Sky",
    artistId: 3,
    description: "A futuristic electronic piece about digital love and virtual connections. This lyric explores the intersection of technology and human emotion.",
    content: `Electric dreams in digital space
    Where our hearts can find a place
    Binary code and human soul
    Together making us whole
    
    In the matrix of our minds
    A new reality we find
    Where connection knows no bounds
    In these electric dreams we're found`,
    genre: "Electronic",
    mood: "Futuristic",
    language: "English",
    createdAt: "2024-02-05T15:20:00Z",
    views: 650,
    likes: 52,
  },
  {
    id: 4,
    title: "Indie Soul",
    artist: "Milo Reed",
    artistId: 4,
    description: "A heartfelt indie ballad about finding yourself through music. This piece speaks to the journey of self-discovery and the power of authentic expression.",
    content: `Strumming strings of my guitar
    Finding out just who we are
    In these chords, I see the truth
    Music sets my spirit loose
    
    Indie soul, I'm breaking free
    From the chains that bound me
    In this melody, I'm found
    Where my heart makes its sound`,
    genre: "Indie",
    mood: "Reflective",
    language: "English",
    createdAt: "2024-02-12T10:15:00Z",
    views: 420,
    likes: 38,
  },
];

// Users data (for authentication mock)
export const STATIC_USERS = [
  {
    id: 1,
    name: "Ava Rivers",
    email: "ava@test.com",
    password: "password123", // In real app, this would be hashed
    role: USER_ROLES.ARTIST,
    artistType: USER_ROLES.LYRICIST,
    token: "mock_token_ava_123",
  },
  {
    id: 2,
    name: "Noah Hale",
    email: "noah@test.com",
    password: "password123",
    role: USER_ROLES.ARTIST,
    artistType: USER_ROLES.PRODUCER,
    token: "mock_token_noah_456",
  },
  {
    id: 3,
    name: "Test User",
    email: "user@test.com",
    password: "password123",
    role: USER_ROLES.USER,
    token: "mock_token_user_789",
  },
];

// Feed posts
export const STATIC_FEED = [
  {
    id: 1,
    userId: 1,
    userName: "Ava Rivers",
    userAvatar: STATIC_ARTISTS[0].profilePhoto,
    type: "lyrics",
    content: "Just uploaded my latest lyrics 'Lost in Sound'! Check it out 🎵",
    itemId: 1,
    createdAt: "2024-02-15T10:00:00Z",
    likes: 45,
    comments: 12,
  },
  {
    id: 2,
    userId: 2,
    userName: "Noah Hale",
    userAvatar: STATIC_ARTISTS[1].profilePhoto,
    type: "beat",
    content: "New beat drop! 'Urban Flow' is now available 🎹",
    itemId: 3,
    createdAt: "2024-02-14T15:30:00Z",
    likes: 67,
    comments: 8,
  },
  {
    id: 3,
    userId: 3,
    userName: "Luna Sky",
    userAvatar: STATIC_ARTISTS[2].profilePhoto,
    type: "collaboration",
    content: "Looking for a lyricist to collaborate on my new electronic track!",
    createdAt: "2024-02-13T09:20:00Z",
    likes: 23,
    comments: 5,
  },
];

// Default export for backward compatibility
export default {
  artists: STATIC_ARTISTS,
  beats: STATIC_BEATS,
  lyrics: STATIC_LYRICS,
  users: STATIC_USERS,
  feed: STATIC_FEED,
};

