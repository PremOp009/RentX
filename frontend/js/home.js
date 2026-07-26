document.addEventListener('DOMContentLoaded', () => {
    const loginBtn = document.getElementById('btn-login');
    const modalOverlay = document.getElementById('login-modal');
    const modalClose = document.getElementById('modal-close');
    
    // Open modal
    if (loginBtn) {
        loginBtn.addEventListener('click', (e) => {
            e.preventDefault();
            modalOverlay.classList.add('active');
        });
    }

    // Close modal
    if (modalClose) {
        modalClose.addEventListener('click', () => {
            modalOverlay.classList.remove('active');
        });
    }

    // Close on outside click
    if (modalOverlay) {
        modalOverlay.addEventListener('click', (e) => {
            if (e.target === modalOverlay) {
                modalOverlay.classList.remove('active');
            }
        });
    }

    // Subtle parallax effect for floating icons
    document.addEventListener('mousemove', (e) => {
        const icons = document.querySelectorAll('.float-icon');
        const x = e.clientX / window.innerWidth - 0.5;
        const y = e.clientY / window.innerHeight - 0.5;
        
        icons.forEach((icon, index) => {
            const speed = (index + 1) * 30;
            const xOffset = x * speed;
            const yOffset = y * speed;
            
            // Note: because the icons already have a CSS float animation on transform, 
            // overriding transform here stops the float animation. 
            // For a mix of both, we should wrap the icon in a container or use margin.
            // Using margin for the parallax to preserve the CSS transform animation:
            icon.style.marginLeft = `${xOffset}px`;
            icon.style.marginTop = `${yOffset}px`;
        });
    });
});
