import React, { useEffect, useMemo, useState } from 'react';
import './TopPage_Not.css';
import { statusInfoFrom } from './status.js';


export default function TopPage({ onNavigate, fetchUser, fetchRentalStatus, onLogout }) {
    const [loading, setLoading] = useState(true);
    const [user, setUser] = useState(null); // { employeeNo, name }
    const [status, setStatus] = useState('none'); // 'none' | 'borrowing'
    const [error, setError] = useState('');


    useEffect(() => {
        let cancelled = false;
        (async () => {
            try {
                const getUser = fetchUser || (async () => ({ employeeNo: '0001', name: '社員氏名' }));
                const getStatus = fetchRentalStatus || (async () => 'none');
                const u = await getUser();
                const s = await getStatus(u.employeeNo);
                if (!cancelled) {
                    setUser(u);
                    setStatus(s);
                    setLoading(false);
                }
            } catch (err) {
                console.error(err);
                if (!cancelled) {
                    setError('読み込みに失敗しました');
                    setLoading(false);
                }
            }
        })();
        return () => { cancelled = true; };
    }, [fetchUser, fetchRentalStatus]);


    const view = useMemo(() => statusInfoFrom(status), [status]);


    // onNavigate が来ていればそれを使い、来ていなければ hash 遷移
    function navigate(path, options) {
        if (onNavigate) return onNavigate(path, options);
        if (typeof window !== 'undefined') {
            if (options?.replace) {
                window.location.replace(`#${path}`); // 履歴を残さず遷移
            } else {
                window.location.hash = path;
            }
        }
    }

    /*
    function navigate(path) {
        if (onNavigate) return onNavigate(path);
        if (typeof window !== 'undefined') window.location.hash = path; // ルーター無しフォールバック
    }
    */


    async function handleLogout() {
        try { if (onLogout) await onLogout(); } catch (err) { console.error('logout failed:', err); }
        try { localStorage.removeItem('session'); } catch (err) { console.warn('localStorage remove failed:', err); }
        navigate('/login', { replace: true }); // ← Loginへ（戻るで戻れない）
    }

   /*
    async function handleLogout() {
        try {
            if (onLogout) await onLogout();
        } catch (err) {
            console.error('logout failed:', err);
        }
        try {
            localStorage.removeItem('session');
        } catch (err) {
            console.warn('localStorage remove failed:', err);
        }
        navigate('/login');
    }
    */

    return (
        <div className='top-root'>
            <div className='top-grid'>
                <aside className='sidebar' aria-label='サイドメニュー'>
                    <div className='hello-box'>
                        <div className='hello'>こんにちは</div>
                        <div className='username' aria-live='polite'>{loading ? '読み込み中…' : (user?.name || '—')}</div>
                    </div>
                    <button className='nav-btn' onClick={() => navigate('/rentals')}>貸出状況</button>
                    <button className='nav-btn' onClick={() => navigate('/devices')}>機器一覧</button>
                    <button className='nav-btn' onClick={() => navigate('/users')}>ユーザー一覧</button>
                    <button className='nav-btn logout' onClick={handleLogout} aria-label='ログアウト'>LOGOUT</button>
                </aside>
                <main>
                    <section className='card' aria-labelledby='title'>
                        <h1 id='title' className='title'>{loading ? '社員氏名' : (user?.name || '社員氏名')}</h1>
                        {error ? (
                            <p className='error' role='alert'>{error}</p>
                        ) : (
                            <div className='status-row' aria-live='polite'>
                                <span className='mut'>貸出状態：</span>
                                <span role='img' aria-label={view.label} style={view.style}>{view.label}</span>
                            </div>
                        )}
                    </section>
                </main>
            </div>
        </div>
    );
}