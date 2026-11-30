<template>
    <footer class="site-footer">
        <div class="container footer-inner">
            <router-link :to="{ name: 'home' }" class="footer-brand" aria-label="Futuristic Labs home">
                <span class="brand-symbol">FL.</span>
                <span><strong>FUTURISTIC LABS</strong><small>TECHNOLOGY & INNOVATION</small></span>
            </router-link>
            <span class="footer-copy">© {{ new Date().getFullYear() }} FUTURISTIC LABS. ALL RIGHTS RESERVED.</span>
            <a href="#top" class="back-to-top">BACK TO TOP ↑</a>
        </div>
    </footer>
</template>
