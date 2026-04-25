document.querySelectorAll('.media-wrapper').forEach(wrapper => {
    const gif = wrapper.querySelector('.feature-gif');
    const indicator = wrapper.querySelector('.hover-indicator');
    const originalSrc = gif.src;

    // Store the original source
    gif.dataset.animated = originalSrc;

    // Create static version by adding a query parameter
    const staticSrc = originalSrc.split('?')[0] + '?static';

    wrapper.addEventListener('mouseenter', () => {
        indicator.style.opacity = '0';
        // Force reload to restart GIF
        gif.src = '';
        gif.src = originalSrc;
    });

    wrapper.addEventListener('mouseleave', () => {
        indicator.style.opacity = '1';
    });
});