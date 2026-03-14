// script.js - Think Silicon Academy

document.addEventListener('DOMContentLoaded', () => {
    initNavbar();
    initRevealAnimations();
    initPlayground();
    initForms();
    initDropdown();
});

// ---- Navbar scroll effect ----
function initNavbar() {
    const navbar = document.getElementById('navbar');
    if (!navbar) return;
    const onScroll = () => {
        if (window.scrollY > 40) navbar.classList.add('scrolled');
        else navbar.classList.remove('scrolled');
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
}

// ---- Reveal on scroll ----
function initRevealAnimations() {
    const els = document.querySelectorAll('.reveal');
    if (!els.length) return;

    const revealEl = (el) => el.classList.add('in-view');

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                revealEl(entry.target);
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0, rootMargin: '0px 0px -40px 0px' });

    els.forEach(el => observer.observe(el));

    // Safety fallback: reveal all after 1.5s in case observer doesn't fire
    setTimeout(() => {
        document.querySelectorAll('.reveal:not(.in-view)').forEach(revealEl);
    }, 1500);
}

// ---- Dropdown ----
function initDropdown() {
    document.querySelectorAll('.nav-dropdown').forEach(dropdown => {
        const toggle = dropdown.querySelector('.nav-dropdown-toggle');
        if (!toggle) return;
        toggle.addEventListener('click', (e) => {
            e.stopPropagation();
            const isOpen = dropdown.classList.contains('open');
            document.querySelectorAll('.nav-dropdown.open').forEach(d => d.classList.remove('open'));
            if (!isOpen) dropdown.classList.add('open');
        });
    });
    document.addEventListener('click', () => {
        document.querySelectorAll('.nav-dropdown.open').forEach(d => d.classList.remove('open'));
    });
}

// ---- Mobile Menu ----
function toggleMobileMenu() {
    const menu = document.getElementById('mobile-menu');
    if (menu) menu.classList.toggle('open');
}
function closeMobileMenu() {
    const menu = document.getElementById('mobile-menu');
    if (menu) menu.classList.remove('open');
}

// ---- Modal ----
function closeModal() {
    const overlay = document.getElementById('success-modal');
    if (overlay) overlay.classList.remove('active');
}
function showModal() {
    const overlay = document.getElementById('success-modal');
    if (overlay) overlay.classList.add('active');
}
document.addEventListener('keydown', e => { if (e.key === 'Escape') closeModal(); });

// ---- Forms ----
function initForms() {
    document.querySelectorAll('form[data-contact]').forEach(form => {
        form.addEventListener('submit', function(e) {
            e.preventDefault();
            if (!this.checkValidity()) { this.reportValidity(); return; }
            showModal();
            this.reset();
        });
    });
}

// ---- Playground ----
function initPlayground() {
    const output = document.getElementById('playground-output');
    const btn = document.getElementById('simulate-btn');
    if (!output || !btn) return;

    btn.addEventListener('click', () => {
        btn.disabled = true;
        btn.innerHTML = '<span class="spinner"></span> Simulating…';
        output.innerHTML = '';

        const lines = [
            { text: '> Initializing RTL environment...', cls: 'text-muted' },
            { text: '> Loading module: alu_top.sv', cls: 'text-muted' },
            { text: '> Compiling testbench: TB_ALU_MAIN', cls: 'text-muted' },
            { text: '> Running simulation @ 100ns...', cls: 'text-cyan-400' },
            { text: '  WARNING: Timing violation at clk_out', cls: 'text-red' },
            { text: '> Auto-correcting parity bits...', cls: 'text-muted' },
            { text: '> Re-running simulation @ 150ns...', cls: 'text-cyan-400' },
            { text: '  ✓ All 14 test cases passed!', cls: 'text-green' },
            { text: '  ✓ Coverage: 100%  |  Timing: CLEAN', cls: 'text-green' },
            { text: '> Simulation complete. Reports exported.', cls: 'text-muted' },
        ];

        let i = 0;
        const interval = setInterval(() => {
            const line = lines[i];
            const p = document.createElement('p');
            p.textContent = line.text;
            p.style.color = line.cls === 'text-red' ? '#f87171' : line.cls === 'text-green' ? '#34d399' : line.cls === 'text-cyan-400' ? '#22d3ee' : '#94a3b8';
            output.appendChild(p);
            output.scrollTop = output.scrollHeight;
            i++;
            if (i >= lines.length) {
                clearInterval(interval);
                btn.disabled = false;
                btn.innerHTML = '<i class="fa-solid fa-bolt"></i> RUN SIMULATION';
            }
        }, 450);
    });
}

function watchVideo() {
    const el = document.createElement('div');
    el.style.cssText = 'position:fixed;inset:0;background:rgba(5,11,24,0.96);z-index:9999;display:flex;align-items:center;justify-content:center;padding:1.5rem;backdrop-filter:blur(12px);';
    el.innerHTML = `
        <div style="position:relative;max-width:720px;width:100%;background:#0d1626;border-radius:1.5rem;overflow:hidden;border:1px solid rgba(255,255,255,0.1);aspect-ratio:16/9;display:flex;align-items:center;justify-content:center;flex-direction:column;gap:1rem;">
            <button onclick="this.closest('div').parentElement.remove()" style="position:absolute;top:1rem;right:1rem;background:rgba(255,255,255,0.1);border:none;color:#fff;width:36px;height:36px;border-radius:50%;cursor:pointer;font-size:1rem;"><i class="fa-solid fa-xmark"></i></button>
            <i class="fa-solid fa-circle-play" style="font-size:4rem;color:#22d3ee;"></i>
            <p style="color:#fff;font-weight:700;font-size:1.2rem;">Live Demo Session</p>
            <p style="color:#64748b;font-size:0.9rem;">Coming Soon — Contact us for a live walkthrough</p>
        </div>
    `;
    el.addEventListener('click', e => { if (e.target === el) el.remove(); });
    document.body.appendChild(el);
}

// Expose globals
window.toggleMobileMenu = toggleMobileMenu;
window.closeMobileMenu = closeMobileMenu;
window.closeModal = closeModal;
window.watchVideo = watchVideo;