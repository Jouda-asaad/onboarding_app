import { useState, useMemo, useRef, useEffect } from 'react';
import { useTheme } from '../context/ThemeContext';
import { useWorkflow } from '../context/WorkflowContext';
import { useNavigate } from 'react-router-dom';
import './Header.css';

const Header = ({ onMenuToggle }) => {
    const { theme, toggleTheme } = useTheme();
    const { instances, templates, agents } = useWorkflow();
    const navigate = useNavigate();

    const [showNotifications, setShowNotifications] = useState(false);
    const [showProfile, setShowProfile] = useState(false);
    const [searchQuery, setSearchQuery] = useState('');
    const [showSearch, setShowSearch] = useState(false);
    const [selectedIndex, setSelectedIndex] = useState(-1);
    const searchRef = useRef(null);
    const inputRef = useRef(null);

    // Generate search results from instances, templates, and agents
    const searchResults = useMemo(() => {
        if (!searchQuery.trim()) return [];

        const query = searchQuery.toLowerCase();
        const results = [];

        // Search instances/workflows
        instances.forEach(instance => {
            if (instance.clientName.toLowerCase().includes(query) ||
                instance.templateName.toLowerCase().includes(query)) {
                results.push({
                    id: instance.id,
                    type: 'workflow',
                    title: instance.clientName,
                    subtitle: instance.templateName,
                    path: `/workflows/${instance.id}`,
                    icon: 'workflow'
                });
            }
        });

        // Search templates
        templates.forEach(template => {
            if (template.name.toLowerCase().includes(query) ||
                template.description.toLowerCase().includes(query)) {
                results.push({
                    id: template.id,
                    type: 'template',
                    title: template.name,
                    subtitle: `${template.steps.length} steps`,
                    path: '/templates',
                    icon: 'template'
                });
            }
        });

        // Search agents
        agents.forEach(agent => {
            if (agent.name.toLowerCase().includes(query) ||
                agent.role.toLowerCase().includes(query)) {
                results.push({
                    id: agent.id,
                    type: 'agent',
                    title: agent.name,
                    subtitle: agent.role,
                    path: null,
                    icon: 'agent'
                });
            }
        });

        return results.slice(0, 8); // Limit to 8 results
    }, [searchQuery, instances, templates, agents]);

    // Handle click outside to close search
    useEffect(() => {
        const handleClickOutside = (e) => {
            if (searchRef.current && !searchRef.current.contains(e.target)) {
                setShowSearch(false);
                setSelectedIndex(-1);
            }
        };
        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    // Handle keyboard navigation
    const handleKeyDown = (e) => {
        if (!showSearch || searchResults.length === 0) return;

        switch (e.key) {
            case 'ArrowDown':
                e.preventDefault();
                setSelectedIndex(prev =>
                    prev < searchResults.length - 1 ? prev + 1 : 0
                );
                break;
            case 'ArrowUp':
                e.preventDefault();
                setSelectedIndex(prev =>
                    prev > 0 ? prev - 1 : searchResults.length - 1
                );
                break;
            case 'Enter':
                e.preventDefault();
                if (selectedIndex >= 0 && searchResults[selectedIndex]?.path) {
                    navigate(searchResults[selectedIndex].path);
                    setShowSearch(false);
                    setSearchQuery('');
                    setSelectedIndex(-1);
                }
                break;
            case 'Escape':
                setShowSearch(false);
                setSelectedIndex(-1);
                inputRef.current?.blur();
                break;
        }
    };

    const handleResultClick = (result) => {
        if (result.path) {
            navigate(result.path);
        }
        setShowSearch(false);
        setSearchQuery('');
        setSelectedIndex(-1);
    };

    const getIcon = (type) => {
        switch (type) {
            case 'workflow':
                return (
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M22 12h-4l-3 9L9 3l-3 9H2" />
                    </svg>
                );
            case 'template':
                return (
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <rect x="3" y="3" width="18" height="18" rx="2" />
                        <path d="M3 9h18M9 21V9" />
                    </svg>
                );
            case 'agent':
                return (
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2" />
                        <circle cx="12" cy="7" r="4" />
                    </svg>
                );
            default:
                return null;
        }
    };

    const notifications = [
        { id: 1, type: 'warning', message: 'Singapore Holdings EDD overdue', time: '2h ago' },
        { id: 2, type: 'info', message: 'TechVenture SSM verified', time: '4h ago' },
        { id: 3, type: 'success', message: 'Tan Wei Ming onboarding complete', time: '1d ago' }
    ];

    return (
        <header className="header">
            <div className="header-left">
                <button className="menu-toggle" onClick={onMenuToggle}>
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M3 12h18M3 6h18M3 18h18" />
                    </svg>
                </button>

                <div className="search-container" ref={searchRef}>
                    <svg className="search-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <circle cx="11" cy="11" r="8" />
                        <path d="M21 21l-4.35-4.35" />
                    </svg>
                    <input
                        ref={inputRef}
                        type="text"
                        className="search-input"
                        placeholder="Search workflows, clients, templates..."
                        value={searchQuery}
                        onChange={(e) => {
                            setSearchQuery(e.target.value);
                            setShowSearch(true);
                            setSelectedIndex(-1);
                        }}
                        onFocus={() => setShowSearch(true)}
                        onKeyDown={handleKeyDown}
                    />
                    <kbd className="search-shortcut">⌘K</kbd>

                    {/* Search Dropdown */}
                    {showSearch && searchQuery && (
                        <div className="search-dropdown animate-fade-in-down">
                            {searchResults.length > 0 ? (
                                <>
                                    <div className="search-results">
                                        {searchResults.map((result, index) => (
                                            <button
                                                key={`${result.type}-${result.id}`}
                                                className={`search-result-item ${index === selectedIndex ? 'selected' : ''}`}
                                                onClick={() => handleResultClick(result)}
                                                onMouseEnter={() => setSelectedIndex(index)}
                                            >
                                                <div className={`result-icon ${result.type}`}>
                                                    {getIcon(result.type)}
                                                </div>
                                                <div className="result-content">
                                                    <span className="result-title">{result.title}</span>
                                                    <span className="result-subtitle">{result.subtitle}</span>
                                                </div>
                                                <span className="result-type">{result.type}</span>
                                            </button>
                                        ))}
                                    </div>
                                    <div className="search-footer">
                                        <span><kbd>↑↓</kbd> navigate</span>
                                        <span><kbd>↵</kbd> select</span>
                                        <span><kbd>esc</kbd> close</span>
                                    </div>
                                </>
                            ) : (
                                <div className="search-empty">
                                    <p>No results for "{searchQuery}"</p>
                                </div>
                            )}
                        </div>
                    )}
                </div>
            </div>

            <div className="header-right">
                <div className="header-actions">
                    {/* Theme Toggle */}
                    <button
                        className="header-btn theme-toggle"
                        onClick={toggleTheme}
                        title={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
                    >
                        <div className="theme-icon-wrapper">
                            {theme === 'dark' ? (
                                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                    <circle cx="12" cy="12" r="5" />
                                    <path d="M12 1v2M12 21v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M1 12h2M21 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42" />
                                </svg>
                            ) : (
                                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                    <path d="M21 12.79A9 9 0 1111.21 3 7 7 0 0021 12.79z" />
                                </svg>
                            )}
                        </div>
                    </button>

                    {/* Notifications */}
                    <div className="dropdown-container">
                        <button
                            className="header-btn notification-btn"
                            onClick={() => {
                                setShowNotifications(!showNotifications);
                                setShowProfile(false);
                            }}
                        >
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                <path d="M18 8A6 6 0 006 8c0 7-3 9-3 9h18s-3-2-3-9" />
                                <path d="M13.73 21a2 2 0 01-3.46 0" />
                            </svg>
                            <span className="notification-badge">3</span>
                        </button>

                        {showNotifications && (
                            <div className="dropdown notification-dropdown animate-fade-in-down">
                                <div className="dropdown-header">
                                    <h4>Notifications</h4>
                                    <button className="btn btn-ghost btn-sm">Mark all read</button>
                                </div>
                                <div className="dropdown-body">
                                    {notifications.map(notif => (
                                        <div key={notif.id} className={`notification-item ${notif.type}`}>
                                            <div className="notification-icon">
                                                {notif.type === 'warning' && (
                                                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                                        <path d="M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0z" />
                                                        <path d="M12 9v4M12 17h.01" />
                                                    </svg>
                                                )}
                                                {notif.type === 'info' && (
                                                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                                        <circle cx="12" cy="12" r="10" />
                                                        <path d="M12 16v-4M12 8h.01" />
                                                    </svg>
                                                )}
                                                {notif.type === 'success' && (
                                                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                                        <path d="M22 11.08V12a10 10 0 11-5.93-9.14" />
                                                        <path d="M22 4L12 14.01l-3-3" />
                                                    </svg>
                                                )}
                                            </div>
                                            <div className="notification-content">
                                                <p>{notif.message}</p>
                                                <span className="notification-time">{notif.time}</span>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                                <div className="dropdown-footer">
                                    <button className="btn btn-ghost btn-sm">View all notifications</button>
                                </div>
                            </div>
                        )}
                    </div>

                    {/* User Profile */}
                    <div className="dropdown-container">
                        <button
                            className="user-menu"
                            onClick={() => {
                                setShowProfile(!showProfile);
                                setShowNotifications(false);
                            }}
                        >
                            <div className="avatar avatar-sm">
                                <span>AD</span>
                            </div>
                            <span className="user-name">Admin</span>
                            <svg className="chevron" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                <path d="M6 9l6 6 6-6" />
                            </svg>
                        </button>

                        {showProfile && (
                            <div className="dropdown profile-dropdown animate-fade-in-down">
                                <div className="profile-header">
                                    <div className="avatar">
                                        <span>AD</span>
                                    </div>
                                    <div>
                                        <p className="profile-name">Admin User</p>
                                        <p className="profile-email">admin@company.com</p>
                                    </div>
                                </div>
                                <div className="dropdown-divider"></div>
                                <button className="dropdown-item">
                                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                        <path d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2" />
                                        <circle cx="12" cy="7" r="4" />
                                    </svg>
                                    Profile Settings
                                </button>
                                <button className="dropdown-item">
                                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                        <circle cx="12" cy="12" r="3" />
                                        <path d="M19.4 15a1.65 1.65 0 00.33 1.82l.06.06a2 2 0 010 2.83 2 2 0 01-2.83 0l-.06-.06a1.65 1.65 0 00-1.82-.33 1.65 1.65 0 00-1 1.51V21a2 2 0 01-4 0v-.09a1.65 1.65 0 00-1.51-1" />
                                    </svg>
                                    Preferences
                                </button>
                                <div className="dropdown-divider"></div>
                                <button className="dropdown-item danger">
                                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                        <path d="M9 21H5a2 2 0 01-2-2V5a2 2 0 012-2h4" />
                                        <polyline points="16 17 21 12 16 7" />
                                        <line x1="21" y1="12" x2="9" y2="12" />
                                    </svg>
                                    Log Out
                                </button>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </header>
    );
};

export default Header;
