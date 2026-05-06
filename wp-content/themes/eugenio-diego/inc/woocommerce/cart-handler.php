<?php
/**
 * Cart page handler.
 *
 * When the WooCommerce cart contains items, this replaces the Elementor-built
 * "empty cart" layout with a fully branded cart view titled "MI GARAJE".
 * The Elementor template is hidden via inline CSS; the real WC cart shortcode
 * is injected through wp_footer into the primary content area.
 */

defined( 'ABSPATH' ) || exit;

add_action( 'wp_footer', function () {
    if ( ! function_exists( 'is_cart' ) || ! is_cart() ) return;
    if ( ! WC()->cart || WC()->cart->is_empty() ) return;
    ?>
    <div class="ed-real-cart">
        <div class="ed-real-cart__inner">
            <div class="ed-real-cart__pre">Tu colección</div>
            <h1 class="ed-real-cart__title">MI GARAJE</h1>
            <p class="ed-real-cart__sub">Productos en tu cesta esperando para llegar a casa.</p>
            <?php echo do_shortcode( '[woocommerce_cart]' ); ?>
        </div>
    </div>
    <script>
    (function(){
        function move() {
            var rc   = document.querySelector('.ed-real-cart');
            var main = document.querySelector('#primary, .site-main, .content-area');
            if ( rc && main && rc.parentElement !== main ) {
                main.insertBefore( rc, main.firstChild );
            }
        }
        if ( document.readyState === 'loading' ) {
            document.addEventListener( 'DOMContentLoaded', move );
        } else {
            move();
        }
    })();
    </script>
    <?php
} );

add_action( 'wp_head', function () {
    if ( ! function_exists( 'is_cart' ) || ! is_cart() ) return;
    if ( ! WC()->cart || WC()->cart->is_empty() ) return;
    ?>
    <style id="ed-cart-handler-css">
    /* Hide Elementor empty-cart template when cart has real items */
    body.woocommerce-cart #primary > .elementor,
    body.woocommerce-cart #primary [data-elementor-type="wp-page"],
    body.woocommerce-cart #primary .e-con.e-parent {
        display: none !important;
    }
    body.woocommerce-cart #primary { min-height: 0 !important; padding: 0 !important; }

    .ed-real-cart {
        background: #0a0a0a;
        padding: 70px clamp(20px, 4vw, 60px) 90px;
        min-height: 70vh;
        font-family: 'Montserrat', sans-serif;
        position: relative;
    }
    .ed-real-cart::before {
        content: "";
        position: absolute;
        top: 0;
        left: 50%;
        transform: translateX(-50%);
        width: min(900px, 90%);
        height: 1px;
        background: linear-gradient(90deg, transparent, rgba(255,26,26,0.6), transparent);
        box-shadow: 0 0 8px rgba(255,26,26,0.6);
    }
    .ed-real-cart__inner { max-width: 1140px; margin: 0 auto; }
    .ed-real-cart__pre {
        font-size: 0.7rem;
        font-weight: 700;
        letter-spacing: 0.24em;
        text-transform: uppercase;
        color: #ff4040;
        margin-bottom: 8px;
    }
    .ed-real-cart__title {
        font-size: clamp(2.4rem, 5.5vw, 3.6rem);
        font-weight: 900;
        line-height: 1.05;
        letter-spacing: -0.03em;
        margin: 0 0 12px;
        color: #fff;
        background: linear-gradient(90deg, #fff 0%, #ff4040 50%, #fff 100%);
        background-size: 200% auto;
        -webkit-background-clip: text;
        background-clip: text;
        -webkit-text-fill-color: transparent;
        animation: edRcShim 4s linear infinite;
    }
    @keyframes edRcShim { to { background-position: 200% center; } }
    .ed-real-cart__sub {
        color: rgba(255,255,255,0.6);
        font-size: 0.95rem;
        line-height: 1.6;
        margin: 0 0 36px;
        max-width: 560px;
    }
    </style>
    <?php
} );
