<?php
/**
 * Eugenio & Diego — Theme Functions
 *
 * Child theme of Astra. Handles asset enqueueing, WooCommerce hooks,
 * and loads all feature modules.
 */

defined( 'ABSPATH' ) || exit;

define( 'ED_VERSION',   '1.0.0' );
define( 'ED_DIR',       get_stylesheet_directory() );
define( 'ED_URI',       get_stylesheet_directory_uri() );


/* ─────────────────────────────────────────
   1. CHILD THEME SETUP
───────────────────────────────────────── */

add_action( 'after_setup_theme', function () {
    load_child_theme_textdomain( 'eugenio-diego', ED_DIR . '/languages' );
} );


/* ─────────────────────────────────────────
   2. ENQUEUE STYLES
───────────────────────────────────────── */

add_action( 'wp_enqueue_scripts', function () {
    // Parent theme (Astra)
    wp_enqueue_style(
        'astra-theme-css',
        get_template_directory_uri() . '/style.css',
        [],
        wp_get_theme( 'astra' )->get( 'Version' )
    );

    // Design system — global CSS (3,500+ lines, 50 sections)
    wp_enqueue_style(
        'ed-main',
        ED_URI . '/assets/css/main.css',
        [ 'astra-theme-css' ],
        ED_VERSION
    );

    // Layout fixes — Elementor container overrides + polish
    wp_enqueue_style(
        'ed-fixes',
        ED_URI . '/assets/css/fixes.css',
        [ 'ed-main' ],
        ED_VERSION
    );

    // Google Fonts — Montserrat
    wp_enqueue_style(
        'ed-fonts',
        'https://fonts.googleapis.com/css2?family=Montserrat:wght@400;500;600;700;800;900&display=swap',
        [],
        null
    );
}, 20 );


/* ─────────────────────────────────────────
   3. ENQUEUE SCRIPTS
───────────────────────────────────────── */

add_action( 'wp_enqueue_scripts', function () {
    $js = ED_URI . '/assets/js/';
    $v  = ED_VERSION;

    // Confetti library (CDN) — loaded only when needed
    wp_register_script( 'canvas-confetti', 'https://cdn.jsdelivr.net/npm/canvas-confetti@1.9.3/dist/confetti.browser.min.js', [], '1.9.3', true );

    // Page loader — fires before DOM paints, so in <head>
    wp_enqueue_script( 'ed-page-loader',          $js . 'page-loader.js',          [],            $v, false );

    // Core interaction modules
    wp_enqueue_script( 'ed-scroll-progress',       $js . 'scroll-progress.js',       [],            $v, true );
    wp_enqueue_script( 'ed-scroll-reveal',         $js . 'scroll-reveal.js',         [],            $v, true );
    wp_enqueue_script( 'ed-cursor',                $js . 'cursor.js',                [],            $v, true );
    wp_enqueue_script( 'ed-magnetic',              $js . 'magnetic.js',              [],            $v, true );
    wp_enqueue_script( 'ed-social-notifications',  $js . 'social-notifications.js',  [],            $v, true );
    wp_enqueue_script( 'ed-easter-egg',            $js . 'easter-egg.js',            [ 'canvas-confetti' ], $v, true );

    // Home-only modules
    if ( is_front_page() || is_page( 'inicio' ) ) {
        wp_enqueue_script( 'ed-particle-field',    $js . 'particle-field.js',    [], $v, true );
        wp_enqueue_script( 'ed-quiz',              $js . 'quiz.js',              [], $v, true );
        wp_enqueue_script( 'ed-home-features-cta', $js . 'home-features-cta.js', [], $v, true );
    }

    // WooCommerce modules
    if ( function_exists( 'is_woocommerce' ) ) {
        wp_enqueue_script( 'canvas-confetti' );
        wp_enqueue_script( 'ed-confetti-cart',     $js . 'confetti-cart.js',     [ 'canvas-confetti' ], $v, true );
        wp_enqueue_script( 'ed-cart-drawer',       $js . 'cart-drawer.js',       [ 'jquery' ],          $v, true );
        wp_localize_script( 'ed-cart-drawer', 'edCartData', [
            'cartUrl'     => wc_get_cart_url(),
            'checkoutUrl' => wc_get_checkout_url(),
            'ajaxUrl'     => admin_url( 'admin-ajax.php' ),
        ] );
        wp_enqueue_script( 'ed-quick-view',        $js . 'quick-view.js',        [],                    $v, true );
        wp_enqueue_script( 'ed-skeleton-loaders',  $js . 'skeleton-loaders.js',  [ 'jquery' ],          $v, true );
    }
}, 20 );


/* ─────────────────────────────────────────
   4. WOOCOMMERCE FEATURES
───────────────────────────────────────── */

require_once ED_DIR . '/inc/woocommerce/stock-badge.php';
require_once ED_DIR . '/inc/woocommerce/cart-handler.php';
require_once ED_DIR . '/inc/woocommerce/garage-endpoint.php';


/* ─────────────────────────────────────────
   5. THEME SUPPORT
───────────────────────────────────────── */

add_action( 'after_setup_theme', function () {
    add_theme_support( 'woocommerce' );
    add_theme_support( 'wc-product-gallery-zoom' );
    add_theme_support( 'wc-product-gallery-lightbox' );
    add_theme_support( 'wc-product-gallery-slider' );
    add_theme_support( 'post-thumbnails' );
    add_theme_support( 'title-tag' );
    add_theme_support( 'html5', [ 'search-form', 'comment-form', 'comment-list', 'gallery', 'caption', 'style', 'script' ] );
} );


