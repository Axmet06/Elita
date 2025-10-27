import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { CartProvider } from './context/CartContext';
import { UserProvider } from './context/UserContext';
import { ToastContainer } from 'react-toastify';
import Header from './components/Header';
import Footer from './components/Footer';
import LocalAssistant from './components/LocalAssistant';
import News from './pages/News';
import NewsDetails from './pages/NewsDetails';
import Home from './pages/Home';
import ProductDetail from './pages/ProductDetail';
import Cart from './pages/Cart';
import Checkout from './pages/Checkout';
import Admin from './pages/Admin';
import AdminLogin from './pages/AdminLogin';
import About from './pages/About';
import Contacts from './pages/Contacts';
import Login from './pages/Login';
import Register from './pages/Register';
import Profile from './pages/Profile';
import TestTwilio from './pages/TestTwilio';
import ProductList from './pages/ProductList';
import TestTelegram from './pages/TestTelegram';
import Reviews from './pages/Reviews';
import './App.css';
import 'react-toastify/dist/ReactToastify.css';

function App() {
  return (
    <UserProvider>
      <CartProvider>
        <Router future={{
          v7_startTransition: true,
          v7_relativeSplatPath: true,
        }}>
          <div className="min-h-screen bg-gray-50 flex flex-col">
            <Header />
            <main className="flex-grow container mx-auto px-4 py-8">
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/product/:id" element={<ProductDetail />} />
                <Route path="/products" element={<ProductList />} />
                <Route path="/cart" element={<Cart />} />
                <Route path="/checkout" element={<Checkout />} />
                <Route path="/admin" element={<Admin />} />
                <Route path="/admin/login" element={<AdminLogin />} />
                <Route path="/about" element={<About />} />
                <Route path="/contacts" element={<Contacts />} />
                <Route path="/login" element={<Login />} />
                <Route path="/register" element={<Register />} />
                <Route path="/profile" element={<Profile />} />
                <Route path="/test-twilio" element={<TestTwilio />} />
                <Route path="/test-telegram" element={<TestTelegram />} />
                <Route path="/reviews" element={<Reviews />} />
                <Route path="/news" element={<News />} />
                <Route path="/news/:id" element={<NewsDetails />} />
              </Routes>
            </main>
            <Footer />
            <LocalAssistant />
            <ToastContainer />
          </div>
        </Router>
      </CartProvider>
    </UserProvider>
  );
}

export default App;