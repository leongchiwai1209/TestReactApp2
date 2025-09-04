import { BrowserRouter, Routes, Route, useNavigate, Navigate } from 'react-router-dom';
import TopPage from './Pages/TopPage/TopPage_Not.jsx';
import Login from './Pages/Login/Login.jsx';
import { fetchUser as apiFetchUser, fetchRentalStatus as apiFetchStatus, logout as apiLogout } from './api';

function TopPageWithRouter() {
    const navigate = useNavigate();
    const onNavigate = (path, options) => navigate(path, options); // ← options対応
    return (
        <TopPage
            onNavigate={onNavigate}
            fetchUser={apiFetchUser}
            fetchRentalStatus={apiFetchStatus}
            onLogout={apiLogout}
        />
    );
}

export default function App() {
    return (
        <BrowserRouter>
            <Routes>
                <Route path="/" element={<TopPageWithRouter />} />
                {/* 既存のページはそのまま */}
                <Route path="/login" element={<Login />} />      {/* ← これが必須 */}
                <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
        </BrowserRouter>
    );
}






/*import React, { useState } from 'react';
import Login from './Pages/Login/Login.jsx';
import './App.css';

// シンプルなルーティング管理
const App = () => {
    const [currentPage, setCurrentPage] = useState('login');

    // ログイン成功時の処理
    const handleLoginSuccess = () => {
        setCurrentPage('dashboard');
    };

    // ログアウト処理
    const handleLogout = () => {
        setCurrentPage('login');
    };

    // Dashboard コンポーネント
    const Dashboard = () => {
        return (
            <div className="dashboard">
                <h1>ログイン成功！PC貸出管理トップページ</h1>
                <button
                    onClick={handleLogout}
                    className="logout-btn"
                >
                    ログアウト
                </button>
            </div>
        );
    };

    // 現在のページに応じてコンポーネントを表示
    return (
        <div className="app">
            {currentPage === 'login' && (
                <Login onLoginSuccess={handleLoginSuccess} />
            )}
            {currentPage === 'dashboard' && (
                <Dashboard />
            )}
        </div>
    );
};

export default App;
*/