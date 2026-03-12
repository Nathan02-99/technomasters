/**
 * components.js
 * Injects shared navbar and footer into every page using embedded HTML strings.
 */

// EMBEDDED NAVBAR HTML 
// Detect if we're in the /pages subfolder or at root
const inPages = window.location.pathname.includes('/pages/');
const root = inPages ? '../' : '';
const pages = inPages ? '' : 'pages/';
const NAVBAR_HTML = `
<div class="nav-container" id="navbar">
    <nav>
        <a class="logo" href="../index.html">
            <div class="logo-icon"><i class="fas fa-layer-group"></i></div>
            Technomasters Limited
        </a>
        <ul class="nav-links">
            <li><a href="../index.html"       data-page="home">Home</a></li>
            <li><a href="about.html"      data-page="about">About Us</a></li>
            <li><a href="services.html"   data-page="services">Services</a></li>
            <li><a href="capability.html" data-page="capability">Capability</a></li>
            <li><a href="portfolio.html"  data-page="portfolio">Portfolio</a></li>
            <li><a href="insights.html"   data-page="insights">Insights</a></li>
            <li><a href="contact.html"    data-page="contact" class="nav-cta">Contact Us</a></li>
        </ul>
        <button class="mobile-menu" onclick="toggleDrawer()"><i class="fas fa-bars"></i></button>
    </nav>
</div>

<div class="mobile-drawer" id="mobileDrawer">
    <div class="drawer-overlay" onclick="toggleDrawer()"></div>
    <div class="drawer-panel">
        <button class="drawer-close" onclick="toggleDrawer()"><i class="fas fa-times"></i></button>
        <a href="../index.html">Home</a>
        <a href="about.html">About Us</a>
        <a href="services.html">Services</a>
        <a href="capability.html">Capability</a>
        <a href="portfolio.html">Portfolio</a>
        <a href="insights.html">Insights</a>
        <a href="contact.html" style="color:var(--secondary);font-weight:700;">Contact Us</a>
    </div>
</div>
`;

//EMBEDDED FOOTER HTML 
const FOOTER_HTML = `
<footer>
    <div class="footer-grid">
        <div class="footer-brand">
            <a class="logo" href="${root}index.html" style="color:white;margin-bottom:1rem;display:inline-flex;">
                <div class="logo-icon"><i class="fas fa-layer-group"></i></div>
                Technomasters Limited
            </a>
            <p>Your trusted partner for procurement excellence. Delivering quality, compliance, and reliability across East Africa since 2009.</p>
            <div class="social-links">
                <a href="#"><i class="fab fa-linkedin-in"></i></a>
                <a href="#"><i class="fab fa-twitter"></i></a>
                <a href="#"><i class="fab fa-facebook-f"></i></a>
                <a href="#"><i class="fab fa-instagram"></i></a>
            </div>
        </div>
        <div class="footer-links">
            <h4>Quick Links</h4>
            <ul>
                <li><a href="${pages}about.html"><i class="fas fa-chevron-right"></i> About Us</a></li>
                <li><a href="${pages}services.html"><i class="fas fa-chevron-right"></i> Services</a></li>
                <li><a href="${pages}portfolio.html"><i class="fas fa-chevron-right"></i> Portfolio</a></li>
                <li><a href="${pages}capability.html"><i class="fas fa-chevron-right"></i> Tender Portal</a></li>
                <li><a href="${pages}insights.html"><i class="fas fa-chevron-right"></i> Insights</a></li>
            </ul>
        </div>
        <div class="footer-links">
            <h4>Services</h4>
            <ul>
                <li><a href="${pages}services.html"><i class="fas fa-chevron-right"></i> General Supplies</a></li>
                <li><a href="${pages}services.html"><i class="fas fa-chevron-right"></i> Construction</a></li>
                <li><a href="${pages}services.html"><i class="fas fa-chevron-right"></i> Medical Supplies</a></li>
                <li><a href="${pages}services.html"><i class="fas fa-chevron-right"></i> ICT Solutions</a></li>
                <li><a href="${pages}services.html"><i class="fas fa-chevron-right"></i> Energy Systems</a></li>
            </ul>
        </div>
        <div class="footer-links">
            <h4>Resources</h4>
            <ul>
                <li><a href="#"><i class="fas fa-chevron-right"></i> Company Profile</a></li>
                <li><a href="${pages}capability.html"><i class="fas fa-chevron-right"></i> Compliance Docs</a></li>
                <li><a href="#"><i class="fas fa-chevron-right"></i> Privacy Policy</a></li>
                <li><a href="#"><i class="fas fa-chevron-right"></i> Terms of Service</a></li>
                <li><a href="${pages}contact.html"><i class="fas fa-chevron-right"></i> Contact Us</a></li>
            </ul>
        </div>
    </div>
    <div class="footer-bottom">
        <p>© 2026 Technomasters Limited. All rights reserved.</p>
        <div class="certification-badges">
            <div class="cert-badge"><i class="fas fa-check-circle"></i> ISO 9001:2015</div>
            <div class="cert-badge"><i class="fas fa-check-circle"></i> AGPO Certified</div>
            <div class="cert-badge"><i class="fas fa-check-circle"></i> PPDA Compliant</div>
        </div>
    </div>
</footer>
`;

//INJECT & INIT
function initComponents() {
    // Inject navbar
    const navPlaceholder = document.getElementById('navbar-placeholder');
    if (navPlaceholder) navPlaceholder.innerHTML = NAVBAR_HTML;

    // Inject footer
    const footerPlaceholder = document.getElementById('footer-placeholder');
    if (footerPlaceholder) footerPlaceholder.innerHTML = FOOTER_HTML;

    // Mark the active nav link
    const current = window.CURRENT_PAGE || '';
    document.querySelectorAll('.nav-links a[data-page]').forEach(a => {
        a.classList.toggle('active-link', a.getAttribute('data-page') === current);
    });

    // Navbar scroll shadow
    window.addEventListener('scroll', () => {
        const nb = document.getElementById('navbar');
        if (nb) nb.classList.toggle('scrolled', window.scrollY > 30);
    });

    // Mobile drawer toggle
    window.toggleDrawer = function () {
        const drawer = document.getElementById('mobileDrawer');
        if (drawer) drawer.classList.toggle('open');
    };

    // Any page-specific init
    if (typeof window.onComponentsReady === 'function') {
        window.onComponentsReady();
    }

    // Trigger fade-ins now that DOM is fully built
    triggerFadeIns();
}

//FADE-IN ON SCROLL
function triggerFadeIns() {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(e => {
            if (e.isIntersecting) {
                e.target.classList.add('visible');
                observer.unobserve(e.target);
            }
        });
    }, { threshold: 0.12 });

    document.querySelectorAll('.fade-in:not(.visible)').forEach(el => observer.observe(el));
}

//LOADER HIDE
window.addEventListener('load', () => {
    setTimeout(() => {
        const loader = document.getElementById('loader');
        if (loader) loader.classList.add('hidden');
        triggerFadeIns();
    }, 400);
});

//CONTACT FORM 
window.submitForm = function (e) {
    e.preventDefault();
    const btn = e.target.querySelector('button[type=submit]');
    btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending...';
    btn.disabled = true;
    setTimeout(() => {
        const msg = document.getElementById('successMsg');
        if (msg) msg.style.display = 'block';
        btn.innerHTML = '<i class="fas fa-check"></i> Sent Successfully';
        btn.style.background = 'var(--success)';
        e.target.reset();
    }, 1800);
};

// PORTFOLIO FILTER
window.filterPortfolio = function (btn, cat) {
    document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    document.querySelectorAll('#portfolioGrid .portfolio-card').forEach(card => {
        const match = cat === 'all' || card.getAttribute('data-cat') === cat;
        card.style.display = match ? 'block' : 'none';
    });
};

// FILE UPLOAD LABEL 
document.addEventListener('change', function (e) {
    if (e.target && e.target.id === 'fileInput') {
        const files = e.target.files;
        if (files.length) {
            const p = e.target.closest('.file-upload')?.querySelector('p');
            if (p) p.textContent = `${files.length} file(s) selected: ${Array.from(files).map(f => f.name).join(', ')}`;
        }
    }
});

//PORTAL TABS
document.addEventListener('click', function (e) {
    if (e.target.classList.contains('portal-tab')) {
        e.target.closest('.portal-header')
            ?.querySelectorAll('.portal-tab')
            .forEach(t => t.classList.remove('active'));
        e.target.classList.add('active');
    }
});

//BOOT 
initComponents();
