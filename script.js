// Custom JavaScript for Dentist Landing Page

// Initialize when document is ready
$(document).ready(function() {
    // Form submission handling
    $('#appointmentForm').on('submit', function(e) {
        e.preventDefault();
        submitAppointmentForm();
    });
    
    // Newsletter form handling
    $('#newsletterForm').on('submit', function(e) {
        e.preventDefault();
        submitNewsletterForm();
    });
    
    // Add smooth scrolling for anchor links
    addSmoothScrolling();
    
    // Add navbar scroll effect
    addNavbarScrollEffect();
    
    // Set minimum date for appointment forms
    setMinDate();
});

// Set minimum date for appointment forms to today
function setMinDate() {
    const today = new Date().toISOString().split('T')[0];
    $('#date').attr('min', today);
}

// Handle appointment form submission
function submitAppointmentForm() {
    const name = $('#name').val();
    const email = $('#email').val();
    const phone = $('#phone').val();
    const date = $('#date').val();
    const time = $('#time').val();
    const service = $('#service').val();
    const message = $('#message').val();
    
    // Simple validation
    if (!name || !email || !phone || !date || !time || !service) {
        alert('Please fill in all required fields.');
        return;
    }
    
    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
        alert('Please enter a valid email address.');
        return;
    }
    
    // Phone validation (simple)
    const phoneRegex = /^[\+]?[1-9][\d]{0,15}$/;
    if (!phoneRegex.test(phone.replace(/[\s\-\(\)]/g, ''))) {
        alert('Please enter a valid phone number.');
        return;
    }
    
    // In a real application, you would send this data to a server
    console.log('Appointment Booking:', { name, email, phone, date, time, service, message });
    
    // Show success message
    $('#successMessage').removeClass('d-none');
    
    // Reset form
    $('#appointmentForm')[0].reset();
    
    // Hide success message after 5 seconds
    setTimeout(function() {
        $('#successMessage').addClass('d-none');
    }, 5000);
}

// Handle newsletter form submission
function submitNewsletterForm() {
    const email = $('#newsletterForm input[type="email"]').val();
    
    // Simple validation
    if (!email) {
        alert('Please enter your email address.');
        return;
    }
    
    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
        alert('Please enter a valid email address.');
        return;
    }
    
    // In a real application, you would send this data to a server
    console.log('Newsletter Subscription:', { email });
    
    // Show success message
    alert('Thank you for subscribing to our newsletter!');
    
    // Reset form
    $('#newsletterForm')[0].reset();
}

// Add smooth scrolling for anchor links
function addSmoothScrolling() {
    $('a[href^="#"]').on('click', function(e) {
        // Don't prevent default for modal triggers or empty hrefs
        if ($(this).attr('data-toggle') === 'modal' || $(this).attr('href') === '#') {
            return;
        }
        
        e.preventDefault();
        
        const targetId = $(this).attr('href');
        const target = $(targetId);
        
        if (target.length) {
            const navbarHeight = $('.navbar').outerHeight();
            const targetPosition = target.offset().top - navbarHeight;
            
            $('html, body').animate({
                scrollTop: targetPosition
            }, 800);
        }
    });
}

// Add navbar scroll effect
function addNavbarScrollEffect() {
    $(window).on('scroll', function() {
        const navbar = $('.navbar');
        if ($(window).scrollTop() > 50) {
            navbar.addClass('scrolled');
        } else {
            navbar.removeClass('scrolled');
        }
    });
    
    // Trigger scroll event on load to set initial state
    $(window).trigger('scroll');
}