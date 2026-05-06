<?php
/**
 * Real-time stock badge on single product pages.
 *
 * Replaces the default WooCommerce stock display with a styled, animated badge
 * that shows urgency levels: critical (≤5 units), low (≤15), and out-of-stock.
 * Supports both simple and variable products.
 */

defined( 'ABSPATH' ) || exit;

add_action( 'woocommerce_before_add_to_cart_form', 'ed_stock_badge', 5 );

function ed_stock_badge() {
    global $product;
    if ( ! $product ) return;

    if ( $product->is_type( 'variable' ) ) {
        $stock = 0;
        foreach ( $product->get_visible_children() as $child_id ) {
            $child = wc_get_product( $child_id );
            if ( $child && $child->managing_stock() ) {
                $stock += max( 0, intval( $child->get_stock_quantity() ) );
            }
        }
    } else {
        if ( ! $product->managing_stock() ) return;
        $stock = intval( $product->get_stock_quantity() );
    }

    if ( $stock <= 0 ) {
        echo '<div class="ed-stock ed-stock--out"><span class="ed-stock__dot"></span>Sin stock disponible</div>';
        return;
    }

    if ( $stock <= 5 ) {
        $msg = '¡Últimas ' . $stock . ' unidades!';
        $cls = 'ed-stock--critical';
    } elseif ( $stock <= 15 ) {
        $msg = 'Solo quedan ' . $stock . ' unidades';
        $cls = 'ed-stock--low';
    } else {
        return;
    }

    echo '<div class="ed-stock ' . esc_attr( $cls ) . '">';
    echo   '<span class="ed-stock__dot"></span>';
    echo   '<span class="ed-stock__text">' . esc_html( $msg ) . '</span>';
    echo '</div>';
}

add_action( 'wp_head', 'ed_stock_badge_css' );

function ed_stock_badge_css() {
    if ( ! is_product() ) return;
    ?>
    <style id="ed-stock-badge-css">
    .woocommerce div.product .stock,
    .ast-stock-detail { display: none !important; }

    .ed-stock {
        display: inline-flex;
        align-items: center;
        gap: 10px;
        padding: 10px 16px;
        margin: 12px 0 18px;
        border-radius: 999px;
        font-family: 'Montserrat', sans-serif;
        font-size: 0.78rem;
        font-weight: 700;
        letter-spacing: 0.08em;
        text-transform: uppercase;
        backdrop-filter: blur(8px);
        -webkit-backdrop-filter: blur(8px);
        border: 1px solid rgba(255,26,26,0.4);
        background: rgba(255,26,26,0.08);
        color: #ff4040;
        animation: edStockPulse 2.4s ease-in-out infinite;
    }
    .ed-stock__dot {
        width: 8px;
        height: 8px;
        border-radius: 50%;
        background: #ff1a1a;
        box-shadow: 0 0 8px #ff1a1a, 0 0 14px rgba(255,26,26,0.6);
        animation: edDotPulse 1.2s ease-in-out infinite;
    }
    .ed-stock--critical {
        border-color: rgba(255,26,26,0.7);
        background: rgba(255,26,26,0.15);
        color: #ffffff;
        box-shadow: 0 0 18px rgba(255,26,26,0.35);
    }
    .ed-stock--low {
        border-color: rgba(255,165,0,0.55);
        background: rgba(255,165,0,0.08);
        color: #ffb347;
    }
    .ed-stock--low .ed-stock__dot {
        background: #ffa500;
        box-shadow: 0 0 8px #ffa500, 0 0 14px rgba(255,165,0,0.6);
    }
    .ed-stock--out {
        border-color: rgba(120,120,120,0.4);
        background: rgba(80,80,80,0.18);
        color: rgba(255,255,255,0.55);
        animation: none;
    }
    .ed-stock--out .ed-stock__dot {
        background: #888;
        box-shadow: none;
        animation: none;
    }
    @keyframes edDotPulse {
        0%, 100% { transform: scale(1); opacity: 1; }
        50%      { transform: scale(1.4); opacity: 0.7; }
    }
    @keyframes edStockPulse {
        0%, 100% { box-shadow: 0 0 0 0 rgba(255,26,26,0); }
        50%      { box-shadow: 0 0 16px rgba(255,26,26,0.25); }
    }
    @media (prefers-reduced-motion: reduce) {
        .ed-stock, .ed-stock__dot { animation: none !important; }
    }
    </style>
    <?php
}
