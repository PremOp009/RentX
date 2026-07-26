const { useState, useEffect } = React;

const FloatingDoodles = () => {
    const icons = ['fa-camera', 'fa-hammer', 'fa-campground', 'fa-bicycle', 'fa-car-side', 'fa-laptop', 'fa-couch', 'fa-gamepad', 'fa-screwdriver-wrench', 'fa-video', 'fa-box-open', 'fa-plug', 'fa-microphone'];
    const [particles, setParticles] = useState([]);

    useEffect(() => {
        const newParticles = Array.from({ length: 35 }).map((_, i) => ({
            id: i,
            icon: icons[Math.floor(Math.random() * icons.length)],
            left: Math.random() * 100, // percentage
            top: Math.random() * 100, // percentage
            size: 1.5 + Math.random() * 3, // rem
            opacity: 0.02 + Math.random() * 0.06, // very subtle
            animDuration: 20 + Math.random() * 30, // slow movement
            animDelay: -(Math.random() * 20),
            xDrift: (Math.random() - 0.5) * 100, // px drift
            yDrift: (Math.random() - 0.5) * 100, // px drift
            rotDrift: (Math.random() - 0.5) * 60, // deg rotation
        }));
        setParticles(newParticles);
    }, []);

    return (
        <div style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', pointerEvents: 'none', overflow: 'hidden' }}>
            <style>{`
                @keyframes floatDoodle {
                    0% { transform: translate(0, 0) rotate(0deg); }
                    33% { transform: translate(var(--x-drift), var(--y-drift)) rotate(var(--rot-drift)); }
                    66% { transform: translate(calc(var(--x-drift) * -0.5), calc(var(--y-drift) * 1.5)) rotate(calc(var(--rot-drift) * -1)); }
                    100% { transform: translate(0, 0) rotate(0deg); }
                }
            `}</style>
            {particles.map(p => (
                <i key={p.id} className={`fa-solid ${p.icon}`} style={{
                    position: 'absolute',
                    left: `${p.left}%`,
                    top: `${p.top}%`,
                    fontSize: `${p.size}rem`,
                    color: '#FF7A00', // theme orange
                    opacity: p.opacity,
                    animation: `floatDoodle ${p.animDuration}s infinite ease-in-out ${p.animDelay}s`,
                    '--x-drift': `${p.xDrift}px`,
                    '--y-drift': `${p.yDrift}px`,
                    '--rot-drift': `${p.rotDrift}deg`,
                }}></i>
            ))}
        </div>
    );
};

const AuraBackground = () => {
    const [mousePos, setMousePos] = useState({ x: window.innerWidth / 2, y: window.innerHeight / 2 });

    useEffect(() => {
        const handleMouseMove = (event) => {
            setMousePos({ x: event.clientX, y: event.clientY });
        };

        window.addEventListener('mousemove', handleMouseMove);
        return () => {
            window.removeEventListener('mousemove', handleMouseMove);
        };
    }, []);

    const containerStyle = {
        width: '100%',
        height: '100%',
        overflow: 'hidden',
        position: 'relative',
        background: 'radial-gradient(circle at center, #1a0800 0%, #000000 100%)'
    };

    const auraStyle = {
        position: 'absolute',
        top: mousePos.y,
        left: mousePos.x,
        width: '800px',
        height: '800px',
        background: 'radial-gradient(circle, rgba(255, 100, 0, 0.4) 0%, rgba(255, 60, 0, 0.1) 40%, rgba(0, 0, 0, 0) 70%)',
        borderRadius: '50%',
        transform: 'translate(-50%, -50%)',
        pointerEvents: 'none',
        transition: 'top 0.1s ease-out, left 0.1s ease-out',
        mixBlendMode: 'screen'
    };
    
    const staticAuraStyle = {
        position: 'absolute',
        top: '50%',
        left: '50%',
        width: '100%',
        height: '100%',
        background: 'radial-gradient(circle at center, rgba(200, 50, 0, 0.15) 0%, transparent 60%)',
        transform: 'translate(-50%, -50%)',
        pointerEvents: 'none',
    };

    return (
        <div style={containerStyle}>
            <div style={staticAuraStyle}></div>
            <FloatingDoodles />
            <div style={auraStyle}></div>
        </div>
    );
};

const rootElement = document.getElementById('react-background');
if (rootElement) {
    const root = ReactDOM.createRoot(rootElement);
    root.render(<AuraBackground />);
}
