import React, { createContext, useContext, useState, useCallback } from 'react';
const uuidv4 = () => crypto.randomUUID();

const AppContext = createContext();

const INITIAL_USERS = [
  { id: 'u1', name: 'Alex Rivera', username: 'alexrivera', avatar: 'AR', color: '#7C3AED' },
  { id: 'u2', name: 'Sam Chen',   username: 'samchen',    avatar: 'SC', color: '#0EA5E9' },
  { id: 'u3', name: 'Jordan Lee', username: 'jordanlee',  avatar: 'JL', color: '#10B981' },
];

const CURRENT_USER = { id: 'me', name: 'You', username: 'yourhandle', avatar: 'YO', color: '#F59E0B' };

const INITIAL_POSTS = [
  {
    id: uuidv4(), userId: 'u1',
    content: 'Just shipped a feature I\'ve been building for 3 weeks. The feeling of seeing it go live never gets old. 🚀',
    image: null, likes: ['u2', 'u3'], comments: [
      { id: uuidv4(), userId: 'u2', text: 'Congrats! That must feel amazing 🎉', createdAt: new Date(Date.now() - 3600000).toISOString() },
    ],
    createdAt: new Date(Date.now() - 7200000).toISOString(), edited: false,
  },
  {
    id: uuidv4(), userId: 'u2',
    content: 'Morning coffee + reading docs = surprisingly productive Sunday. What\'s everyone working on this week?',
    image: null, likes: ['u1'], comments: [],
    createdAt: new Date(Date.now() - 14400000).toISOString(), edited: false,
  },
  {
    id: uuidv4(), userId: 'u3',
    content: 'Hot take: dark mode is not just aesthetic — it genuinely helps me focus. Light mode feels like staring into the sun after 10 PM.',
    image: null, likes: ['u1', 'u2', 'me'], comments: [
      { id: uuidv4(), userId: 'u1', text: 'Hard agree. My eyes thank me every day.', createdAt: new Date(Date.now() - 1800000).toISOString() },
    ],
    createdAt: new Date(Date.now() - 21600000).toISOString(), edited: false,
  },
];

export function AppProvider({ children }) {
  const [theme, setTheme] = useState('dark');
  const [posts, setPosts] = useState(INITIAL_POSTS);
  const [activeTab, setActiveTab] = useState('feed');
  const [notifications, setNotifications] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [toast, setToast] = useState(null);

  const showToast = useCallback((message, type = 'success') => {
    const id = uuidv4();
    setToast({ id, message, type });
    setTimeout(() => setToast(null), 3000);
  }, []);

  const toggleTheme = () => setTheme(t => t === 'dark' ? 'light' : 'dark');

  // POSTS CRUD
  const createPost = useCallback((content, image = null) => {
    const post = {
      id: uuidv4(), userId: 'me', content, image,
      likes: [], comments: [],
      createdAt: new Date().toISOString(), edited: false,
    };
    setPosts(prev => [post, ...prev]);
    addNotification({ message: 'Post published!', type: 'success' });
    showToast('Post published!');
  }, [showToast]);

  const updatePost = useCallback((postId, content) => {
    setPosts(prev => prev.map(p => p.id === postId ? { ...p, content, edited: true } : p));
    showToast('Post updated.');
  }, [showToast]);

  const deletePost = useCallback((postId) => {
    setPosts(prev => prev.filter(p => p.id !== postId));
    showToast('Post deleted.', 'info');
  }, [showToast]);

  const toggleLike = useCallback((postId) => {
    setPosts(prev => prev.map(p => {
      if (p.id !== postId) return p;
      const liked = p.likes.includes('me');
      return { ...p, likes: liked ? p.likes.filter(id => id !== 'me') : [...p.likes, 'me'] };
    }));
  }, []);

  // COMMENTS CRUD
  const addComment = useCallback((postId, text) => {
    const comment = { id: uuidv4(), userId: 'me', text, createdAt: new Date().toISOString() };
    setPosts(prev => prev.map(p => p.id === postId ? { ...p, comments: [...p.comments, comment] } : p));
    showToast('Comment added.');
  }, [showToast]);

  const editComment = useCallback((postId, commentId, text) => {
    setPosts(prev => prev.map(p => {
      if (p.id !== postId) return p;
      return { ...p, comments: p.comments.map(c => c.id === commentId ? { ...c, text, edited: true } : c) };
    }));
    showToast('Comment updated.');
  }, [showToast]);

  const deleteComment = useCallback((postId, commentId) => {
    setPosts(prev => prev.map(p => {
      if (p.id !== postId) return p;
      return { ...p, comments: p.comments.filter(c => c.id !== commentId) };
    }));
    showToast('Comment deleted.', 'info');
  }, [showToast]);

  const addNotification = (notif) => {
    setNotifications(prev => [{ id: uuidv4(), ...notif, createdAt: new Date().toISOString(), read: false }, ...prev]);
  };

  const markAllRead = () => setNotifications(prev => prev.map(n => ({ ...n, read: true })));

  const getUserById = (id) => {
    if (id === 'me') return CURRENT_USER;
    return INITIAL_USERS.find(u => u.id === id) || CURRENT_USER;
  };

  const filteredPosts = searchQuery.trim()
    ? posts.filter(p => p.content.toLowerCase().includes(searchQuery.toLowerCase()) ||
        getUserById(p.userId).name.toLowerCase().includes(searchQuery.toLowerCase()))
    : posts;

  return (
    <AppContext.Provider value={{
      theme, toggleTheme,
      posts: filteredPosts, allPosts: posts, setPosts,
      createPost, updatePost, deletePost, toggleLike,
      addComment, editComment, deleteComment,
      activeTab, setActiveTab,
      notifications, markAllRead,
      searchQuery, setSearchQuery,
      currentUser: CURRENT_USER, users: INITIAL_USERS,
      getUserById, toast,
    }}>
      {children}
    </AppContext.Provider>
  );
}

export const useApp = () => useContext(AppContext);
