import UserMenu from './UserMenu';
import './Header.css';

const Header = ({ userEmail, onProfileClick, onLogout }) => (
  <header className="header">
    <p className="header-title">My Planner</p>
    <UserMenu userEmail={userEmail} onProfileClick={onProfileClick} onLogout={onLogout} />
  </header>
);

export default Header;
