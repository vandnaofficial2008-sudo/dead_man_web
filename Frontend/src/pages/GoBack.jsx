import { Link } from 'react-router-dom';

const VerifiedPage = () => {
    return (
        <div className="verified-wrapper">
            <div className="verified-card">
                <div className="verified-badge">
                    <span className="verified-dot" />
                    Protocol Activated
                </div>

                <div className="verified-icon">✓</div>

                <h1 className="verified-title">
                    Email <span>Verified</span>
                </h1>

                <p className="verified-subtitle">
                    Your account is confirmed. You can now go back and log in to start your deadline protocol.
                </p>

                <Link to="/login" className="verified-btn">
                    Go Back & Login
                </Link>
            </div>
        </div>
    );
};

export default VerifiedPage;
