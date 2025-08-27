// Wait for the DOM to be fully loaded
document.addEventListener('DOMContentLoaded', function() {
    // Elements
    const downloadBtn = document.getElementById('download-qr');
    const qrcodeDiv = document.getElementById('qrcode');
    
    // Base URL for the website
    const baseUrl = 'https://www.themodernwindows.com'; // Replace with actual domain
    
    // Generate QR code automatically when page loads
    function generateQRCode() {
        // Clear previous QR code
        qrcodeDiv.innerHTML = '';
        
        // Generate QR code with direct link to website
        const qr = qrcode(0, 'M');
        qr.addData(baseUrl);
        qr.make();
        
        // Display QR code
        qrcodeDiv.innerHTML = qr.createImgTag(5);
    }
    
    // Generate QR code when page loads
    generateQRCode();
    
    // Download QR code
    downloadBtn.addEventListener('click', function() {
        const img = qrcodeDiv.querySelector('img');
        if (!img) return;
        
        // Create a temporary link
        const link = document.createElement('a');
        link.href = img.src;
        link.download = 'modern-windows-qrcode.png';
        
        // Trigger download
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    });
    
    // Smooth scrolling for navigation links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            const targetElement = document.querySelector(targetId);
            
            if (targetElement) {
                window.scrollTo({
                    top: targetElement.offsetTop - 70,
                    behavior: 'smooth'
                });
            }
        });
    });
    
    // Add animation classes to elements when they come into view
    const animateOnScroll = function() {
        const elements = document.querySelectorAll('.service-card, .testimonial-card, .qr-result, .proprietor-info');
        
        elements.forEach(element => {
            const elementPosition = element.getBoundingClientRect().top;
            const windowHeight = window.innerHeight;
            
            if (elementPosition < windowHeight - 100) {
                element.classList.add('fade-in');
            }
        });
    };
    
    // Run animation check on load and scroll
    window.addEventListener('load', animateOnScroll);
    window.addEventListener('scroll', animateOnScroll);
    
    // Testimonial slider functionality
    const testimonialSlider = document.querySelector('.testimonial-slider');
    const dots = document.querySelectorAll('.dot');
    let currentSlide = 0;
    
    function showSlide(index) {
        if (!testimonialSlider) return;
        
        testimonialSlider.style.transform = `translateX(-${index * 100}%)`;
        
        // Update active dot
        dots.forEach((dot, i) => {
            dot.classList.toggle('active', i === index);
        });
        
        currentSlide = index;
    }
    
    // Set up dot click events
    if (dots.length > 0) {
        dots.forEach((dot, index) => {
            dot.addEventListener('click', () => showSlide(index));
        });
        
        // Auto-advance slides every 5 seconds
        setInterval(() => {
            currentSlide = (currentSlide + 1) % dots.length;
            showSlide(currentSlide);
        }, 5000);
    }
});