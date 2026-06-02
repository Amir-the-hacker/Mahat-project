import { Navigate } from 'react-router-dom';
import { useAuth } from '../auth/AuthContext';

// ── Google logo SVG ───────────────────────────────────────────────────────────

const GoogleLogo = () => (
  <svg width="18" height="18" viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z" />
    <path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z" />
    <path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z" />
    <path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z" />
  </svg>
);

// ── Login Page (Arduino/Console Retro Tech Theme) ─────────────────────────────
// No high-resource SVG blurs, no complex float loops, runs fast on any hardware.

const LoginPage: React.FC = () => {
  const { user, isLoading, login, loginAsGuest } = useAuth();

  if (!isLoading && user) return <Navigate to="/" replace />;

  return (
    <>
      <style>{`
        .arduino-card {
          border: 2px solid #00979D;
          box-shadow: 4px 4px 0px #005a5e;
          background: #0f1c1c;
        }
        .arduino-btn {
          border: 2px solid #00979D;
          background: transparent;
          color: #00f3ff;
          transition: all 0.15s steps(4);
          font-family: 'Courier New', Courier, monospace;
        }
        .arduino-btn:hover {
          background: #00979D;
          color: #0f1c1c;
          box-shadow: 0 0 8px rgba(0, 243, 255, 0.4);
          transform: translate(-1px, -1px);
        }
        .arduino-btn:active {
          transform: translate(1px, 1px);
        }
        .pixel-grid {
          background-size: 20px 20px;
          background-image: 
            linear-gradient(to right, rgba(0, 151, 157, 0.05) 1px, transparent 1px),
            linear-gradient(to bottom, rgba(0, 151, 157, 0.05) 1px, transparent 1px);
        }
        .blinking-cursor {
          display: inline-block;
          width: 8px;
          height: 15px;
          background: #00f3ff;
          margin-left: 4px;
          animation: blink 1s steps(2) infinite;
        }
        @keyframes blink {
          0%, 100% { opacity: 0; }
          50% { opacity: 1; }
        }
      `}</style>

      <div
        className="pixel-grid"
        style={{
          minHeight: '100vh',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          background: '#070c0c',
          position: 'relative',
          overflow: 'hidden',
          fontFamily: "'Courier New', Courier, monospace",
          color: '#00f3ff',
        }}
      >
        {/* Subtle schematic/blueprint line aesthetics instead of heavy blurred circles */}
        <div
          style={{
            position: 'absolute',
            width: '100%',
            height: '1px',
            background: 'rgba(0, 151, 157, 0.15)',
            top: '30%',
            left: 0,
          }}
        />
        <div
          style={{
            position: 'absolute',
            width: '100%',
            height: '1px',
            background: 'rgba(0, 151, 157, 0.15)',
            top: '70%',
            left: 0,
          }}
        />
        <div
          style={{
            position: 'absolute',
            height: '100%',
            width: '1px',
            background: 'rgba(0, 151, 157, 0.15)',
            left: '20%',
            top: 0,
          }}
        />
        <div
          style={{
            position: 'absolute',
            height: '100%',
            width: '1px',
            background: 'rgba(0, 151, 157, 0.15)',
            left: '80%',
            top: 0,
          }}
        />

        <div
          className="arduino-card"
          style={{
            position: 'relative',
            zIndex: 10,
            width: '100%',
            maxWidth: '440px',
            margin: '0 16px',
            padding: '32px 28px',
          }}
        >
          {/* Top schematic badge */}
          <div
            style={{
              position: 'absolute',
              top: '-12px',
              left: '20px',
              background: '#070c0c',
              padding: '0 8px',
              fontSize: '11px',
              color: '#00979D',
              border: '1px solid #00979D',
              textTransform: 'uppercase',
            }}
          >
            SYS_INIT // v1.0.0
          </div>

          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
            }}
          >
            {/* Retro Board Icon */}
            <div
              style={{
                width: '56px',
                height: '56px',
                border: '2px dashed #00979D',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                marginBottom: '20px',
              }}
            >
              <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#00f3ff" strokeWidth="2">
                <rect x="2" y="4" width="20" height="16" rx="2" />
                <path d="M6 8h2v2H6zM10 8h4v2h-4zM6 14h8v2H6z" />
                <circle cx="18" cy="10" r="1" fill="#00f3ff" />
                <circle cx="18" cy="14" r="1" fill="#00f3ff" />
              </svg>
            </div>

            <h1
              style={{
                fontSize: '20px',
                fontWeight: 'bold',
                margin: '0 0 8px 0',
                textAlign: 'center',
                textTransform: 'uppercase',
                letterSpacing: '1px',
              }}
            >
              MAHAT CONSOLE
              <span className="blinking-cursor" />
            </h1>

            <p
              style={{
                color: '#00979D',
                fontSize: '13px',
                margin: '0 0 28px 0',
                textAlign: 'center',
                lineHeight: '1.4',
              }}
            >
              CONNECT_AUTH_STREAM: GOOGLE_SSO
            </p>

            <div
              style={{
                width: '100%',
                height: '1px',
                background: 'rgba(0, 151, 157, 0.25)',
                marginBottom: '28px',
              }}
            />

            <button
              id="google-login-btn"
              className="arduino-btn"
              onClick={login}
              style={{
                width: '100%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '12px',
                padding: '12px 20px',
                fontSize: '14px',
                fontWeight: 'bold',
                cursor: 'pointer',
                textTransform: 'uppercase',
              }}
            >
              <GoogleLogo />
              RUN auth_google.bin
            </button>

            {/* Divider */}
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '12px',
                width: '100%',
                margin: '16px 0',
              }}
            >
              <div style={{ flex: 1, height: '1px', background: 'rgba(0, 151, 157, 0.25)' }} />
              <span style={{ color: '#00979D', fontSize: '11px' }}>OR</span>
              <div style={{ flex: 1, height: '1px', background: 'rgba(0, 151, 157, 0.25)' }} />
            </div>

            {/* Guest Button */}
            <button
              id="guest-login-btn"
              className="arduino-btn"
              onClick={loginAsGuest}
              style={{
                width: '100%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '12px',
                padding: '12px 20px',
                fontSize: '14px',
                fontWeight: 'bold',
                cursor: 'pointer',
                textTransform: 'uppercase',
                borderColor: '#005a5e',
                color: '#00979D',
              }}
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                <circle cx="12" cy="7" r="4" />
              </svg>
              ENTER_AS_GUEST
            </button>

            <div
              style={{
                color: 'rgba(0, 151, 157, 0.4)',
                fontSize: '10px',
                marginTop: '24px',
                textAlign: 'center',
                lineHeight: '1.4',
              }}
            >
              [INFO] SECURE CHANNEL ACTIVE
              <br />
              COMPILER OPTIMIZATION ENABLED
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default LoginPage;
