class CustomNavbar extends HTMLElement {
    connectedCallback() {
        this.attachShadow({ mode: 'open' });
        this.shadowRoot.innerHTML = `
            <style>
                .navbar {
                    transition: all 0.3s ease;
                }
                .scrolled {
                    background-color: white;
                    box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
                }
                .nav-link {
                    position: relative;
                }
                .nav-link:after {
                    content: '';
                    position: absolute;
                    width: 0;
                    height: 2px;
                    bottom: 0;
                    left: 0;
                    background-color: #1e40af;
                    transition: width 0.3s ease;
                }
                .nav-link:hover:after {
                    width: 100%;
                }
                .mobile-menu {
                    max-height: 0;
                    overflow: hidden;
                    transition: max-height 0.3s ease-out;
                }
                .mobile-menu.open {
                    max-height: 500px;
                }
                @media (min-width: 768px) {
                    .mobile-menu {
                        max-height: none !important;
                    }
                }
            </style>
            <nav class="navbar fixed w-full z-50 bg-white md:bg-transparent text-gray-800 md:text-white">
                <div class="container mx-auto px-4 py-4">
                    <div class="flex justify-between items-center">
                        <a href="/" class="flex items-center">
                            <span class="text-xl font-bold">Klub Kampa</span>
                        </a>
                        
                        <div class="hidden md:flex space-x-8">
                            <a href="/" class="nav-link font-medium">Domů</a>
                            <a href="#about" class="nav-link font-medium">O nás</a>
                            <a href="#events" class="nav-link font-medium">Akce</a>
                            <a href="#" class="nav-link font-medium">Menu</a>
                            <a href="#" class="nav-link font-medium">Kontakt</a>
                        </div>
                        
                        <button class="md:hidden focus:outline-none menu-toggle">
                            <i data-feather="menu" class="w-6 h-6"></i>
                        </button>
                    </div>
                    
                    <div class="mobile-menu mt-4 md:hidden">
                        <div class="flex flex-col space-y-3">
                            <a href="/" class="nav-link font-medium">Domů</a>
                            <a href="#about" class="nav-link font-medium">O nás</a>
                            <a href="#events" class="nav-link font-medium">Akce</a>
                            <a href="#" class="nav-link font-medium">Menu</a>
                            <a href="#" class="nav-link font-medium">Kontakt</a>
                        </div>
                    </div>
                </div>
            </nav>
            <script>feather.replace();</script>
        `;

        // Mobile menu toggle
        const menuToggle = this.shadowRoot.querySelector('.menu-toggle');
        const mobileMenu = this.shadowRoot.querySelector('.mobile-menu');

        menuToggle.addEventListener('click', () => {
            mobileMenu.classList.toggle('open');
            const icon = menuToggle.querySelector('i');
            if (mobileMenu.classList.contains('open')) {
                icon.setAttribute('data-feather', 'x');
            } else {
                icon.setAttribute('data-feather', 'menu');
            }
            feather.replace();
        });

        // Change navbar style on scroll
        window.addEventListener('scroll', () => {
            const navbar = this.shadowRoot.querySelector('.navbar');
            if (window.scrollY > 50) {
                navbar.classList.add('scrolled');
                navbar.classList.remove('md:text-white');
                navbar.classList.add('md:text-gray-800');
            } else {
                navbar.classList.remove('scrolled');
                navbar.classList.add('md:text-white');
                navbar.classList.remove('md:text-gray-800');
            }
        });
    }
}

customElements.define('custom-navbar', CustomNavbar);