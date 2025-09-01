import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './contexts/AuthContext';
import Header from './components/Header';
import Footer from './components/Footer';
import Home from './pages/Home';
import Discover from './pages/Discover';
import Search from './pages/Search';
import Creation from './pages/Creation';
import AnnouncementDetail from './pages/AnnouncementDetail';
import PublishAnnouncement from './pages/PublishAnnouncement';
import Login from './pages/Login';
import Register from './pages/Register';
import Messages from './pages/Messages';
import Profile from './pages/Profile';
import Service from './pages/Service';
import Figurant from './pages/Figurant';
import Project from './pages/Project';
import './index.css';

const App: React.FC = () => {
  return (
    <AuthProvider>
      <Router>
        <div className="min-h-screen bg-background">
          <Header />
          <main className="pb-20 md:pb-0">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/discover" element={<Discover />} />
              <Route path="/search" element={<Search />} />
              <Route path="/creation" element={<Creation />} />
              <Route path="/service" element={<Service />} />
              <Route path="/figurant" element={<Figurant />} />
              <Route path="/project" element={<Project />} />
              <Route path="/announcement/:id" element={<AnnouncementDetail />} />
              <Route path="/publish" element={<PublishAnnouncement />} />
              <Route path="/login" element={<Login />} />
              <Route path="/register" element={<Register />} />
              <Route path="/messages" element={<Messages />} />
              <Route path="/profile" element={<Profile />} />
            </Routes>
          </main>
          <Footer />
        </div>
      </Router>
    </AuthProvider>
  );
};

export default App;
