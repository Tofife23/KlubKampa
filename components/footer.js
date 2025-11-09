class CustomFooter extends HTMLElement {
    connectedCallback() {
        this.attachShadow({ mode: 'open' });
        this.shadowRoot.innerHTML = `
            <style>
                .footer-link:hover {
                    color: #1e40af;
                    transform: translateX(5px);
                }
                .social-icon {
                    transition: all 0.3s ease;
                }
                .social-icon:hover {
                    transform: translateY(-3px);
                }
            </style>
            <footer class="bg-gray-900 text-white py-12 px-4">
                <div class="container mx-auto">
                    <div class="grid grid-cols-1 md:grid-cols-4 gap-8">
                        <div>
                            <h3 class="text-xl font-bold mb-4">Klub Kampa</h3>
                            <p class="text-gray-400 mb-4">Studentský klub nejen pro studenty</p>
                            <div class="flex space-x-4">
                                <a href="#" class="social-icon text-gray-400 hover:text-white">
                                    <i data-feather="facebook"></i>
                                </a>
                                <a href="#" class="social-icon text-gray-400 hover:text-white">
                                    <i data-feather="instagram"></i>
                                </a>
                                <a href="#" class="social-icon text-gray-400 hover:text-white">
                                    <i data-feather="twitter"></i>
                                </a>
                            </div>
                        </div>
                        <div>
                            <h4 class="font-bold mb-4">Otevírací doba</h4>
                            <ul class="space-y-2">
                                <li class="text-gray-400">Po-Pá: 8:00-22:00</li>
                                <li class="text-gray-400">So-Ne: 10:00-23:00</li>
                            </ul>
                        </div>
                        <div>
                            <h4 class="font-bold mb-4">Navigace</h4>
                            <ul class="space-y-2">
                                <li><a href="/" class="footer-link text-gray-400 hover:text-white transition">Domů</a></li>
                                <li><a href="#about" class="footer-link text-gray-400 hover:text-white transition">O nás</a></li>
                                <li><a href="#events" class="footer-link text-gray-400 hover:text-white transition">Akce</a></li>
                                <li><a href="#" class="footer-link text-gray-400 hover:text-white transition">Menu</a></li>
                                <li><a href="#" class="footer-link text-gray-400 hover:text-white transition">Kontakt</a></li>
                            </ul>
                        </div>
                        <div>
                            <h4 class="font-bold mb-4">Kontakt</h4>
                            <ul class="space-y-2">
                                <li class="flex items-center text-gray-400">
                                    <i data-feather="map-pin" class="w-4 h-4 mr-2"></i>
                                    Studentská 1, Praha 1
                                </li>
                                <li class="flex items-center text-gray-400">
                                    <i data-feather="mail" class="w-4 h-4 mr-2"></i>
                                    info@kampaklub.cz
                                </li>
                                <li class="flex items-center text-gray-400">
                                    <i data-feather="phone" class="w-4 h-4 mr-2"></i>
                                    +420 123 456 789
                                </li>
                            </ul>
                        </div>
                    </div>
                    <div class="border-t border-gray-800 mt-12 pt-6 text-center text-gray-400">
                        <p>© ${new Date().getFullYear()} Studentský klub Kampa. Všechna práva vyhrazena.</p>
                    </div>
                </div>
            </footer>
            <script>feather.replace();</script>
        `;
    }
}

customElements.define('custom-footer', CustomFooter);