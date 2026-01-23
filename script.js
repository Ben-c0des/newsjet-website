/**
 * NewsJet Website - Navigation and Routing Script
 * Vanilla JavaScript with hash-based routing
 */

(function() {
    'use strict';

    // DOM Elements
    const sections = document.querySelectorAll('.section');
    const navLinks = document.querySelectorAll('.nav-link');
    const mobileNavLinks = document.querySelectorAll('.mobile-nav-link');
    const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
    const mobileMenu = document.querySelector('.mobile-menu');

    // Valid sections
    const validSections = ['home', 'support', 'privacy'];

    /**
     * Navigate to a section based on hash
     * @param {string} hash - The URL hash (e.g., '#support')
     */
    function navigateToSection(hash) {
        // Remove the '#' and default to 'home' if empty
        let sectionId = hash.replace('#', '') || 'home';

        // Validate section exists
        if (!validSections.includes(sectionId)) {
            sectionId = 'home';
        }

        // Hide all sections
        sections.forEach(section => {
            section.classList.add('hidden');
        });

        // Show the target section
        const targetSection = document.getElementById(sectionId);
        if (targetSection) {
            targetSection.classList.remove('hidden');
        }

        // Update nav link active states
        updateActiveNavLink(sectionId);

        // Close mobile menu if open
        closeMobileMenu();

        // Scroll to top of page
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }

    /**
     * Update active state on navigation links
     * @param {string} sectionId - The active section ID
     */
    function updateActiveNavLink(sectionId) {
        // Desktop nav links
        navLinks.forEach(link => {
            const linkSection = link.getAttribute('data-section');
            if (linkSection === sectionId) {
                link.classList.add('active');
            } else {
                link.classList.remove('active');
            }
        });

        // Mobile nav links
        mobileNavLinks.forEach(link => {
            const linkSection = link.getAttribute('data-section');
            if (linkSection === sectionId) {
                link.classList.add('active');
            } else {
                link.classList.remove('active');
            }
        });
    }

    /**
     * Toggle mobile menu visibility
     */
    function toggleMobileMenu() {
        mobileMenuBtn.classList.toggle('active');
        mobileMenu.classList.toggle('active');
    }

    /**
     * Close mobile menu
     */
    function closeMobileMenu() {
        mobileMenuBtn.classList.remove('active');
        mobileMenu.classList.remove('active');
    }

    /**
     * Handle hash change events
     */
    function handleHashChange() {
        navigateToSection(window.location.hash);
    }

    /**
     * Handle nav link clicks
     * @param {Event} event - Click event
     */
    function handleNavLinkClick(event) {
        const href = event.currentTarget.getAttribute('href');

        // If it's an internal hash link, handle navigation
        if (href && href.startsWith('#')) {
            // Let the browser update the hash, then handle navigation
            // The hashchange event will trigger navigateToSection
        }
    }

    /**
     * Initialize the page
     */
    function init() {
        // Handle initial hash on page load
        if (window.location.hash) {
            navigateToSection(window.location.hash);
        } else {
            // Default to home
            navigateToSection('#home');
        }

        // Listen for hash changes
        window.addEventListener('hashchange', handleHashChange);

        // Desktop nav link clicks
        navLinks.forEach(link => {
            link.addEventListener('click', handleNavLinkClick);
        });

        // Mobile nav link clicks
        mobileNavLinks.forEach(link => {
            link.addEventListener('click', handleNavLinkClick);
        });

        // Mobile menu toggle
        if (mobileMenuBtn) {
            mobileMenuBtn.addEventListener('click', toggleMobileMenu);
        }

        // Close mobile menu when clicking outside
        document.addEventListener('click', function(event) {
            if (mobileMenu && mobileMenu.classList.contains('active')) {
                if (!mobileMenu.contains(event.target) && !mobileMenuBtn.contains(event.target)) {
                    closeMobileMenu();
                }
            }
        });

        // Handle footer links
        const footerLinks = document.querySelectorAll('.footer-links a');
        footerLinks.forEach(link => {
            link.addEventListener('click', handleNavLinkClick);
        });

        // Handle any other internal links (like in support/privacy content)
        document.querySelectorAll('a[href^="#"]').forEach(link => {
            link.addEventListener('click', function(event) {
                const href = this.getAttribute('href');
                if (href && validSections.includes(href.replace('#', ''))) {
                    handleNavLinkClick(event);
                }
            });
        });
    }

    // Initialize when DOM is ready
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }

})();
