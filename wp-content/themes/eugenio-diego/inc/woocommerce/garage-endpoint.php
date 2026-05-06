<?php
/**
 * "Mi Garaje" — WooCommerce account endpoint.
 *
 * Registers a custom /mi-cuenta/garaje/ endpoint that displays all products
 * the logged-in user has purchased, rendered as a branded grid of 3D-hover cards.
 * Accessible from the WooCommerce "My Account" navigation.
 */

defined( 'ABSPATH' ) || exit;

add_action( 'init', function () {
    add_rewrite_endpoint( 'garaje', EP_ROOT | EP_PAGES );
} );

add_filter( 'woocommerce_account_menu_items', function ( $items ) {
    $new = [];
    foreach ( $items as $key => $label ) {
        $new[ $key ] = $label;
        if ( $key === 'dashboard' ) {
            $new['garaje'] = 'Mi Garaje';
        }
    }
    return $new;
} );

add_action( 'woocommerce_account_garaje_endpoint', 'ed_garaje_content' );

function ed_garaje_content() {
    if ( ! is_user_logged_in() ) return;

    $customer_orders = wc_get_orders( [
        'customer' => get_current_user_id(),
        'status'   => [ 'completed', 'processing' ],
        'limit'    => -1,
    ] );

    $product_map = [];
    foreach ( $customer_orders as $order ) {
        foreach ( $order->get_items() as $item ) {
            $pid = $item->get_product_id();
            if ( ! $pid ) continue;
            if ( ! isset( $product_map[ $pid ] ) ) {
                $product = wc_get_product( $pid );
                if ( ! $product ) continue;
                $product_map[ $pid ] = [
                    'product' => $product,
                    'qty'     => 0,
                    'date'    => $order->get_date_created(),
                ];
            }
            $product_map[ $pid ]['qty'] += $item->get_quantity();
        }
    }

    $count = count( $product_map );
    ?>
    <div class="ed-garaje">
        <div class="ed-garaje__header">
            <div class="ed-garaje__tag">Tu colección personal</div>
            <h2 class="ed-garaje__title">MI GARAJE</h2>
            <div class="ed-garaje__stats">
                <span class="ed-stat">
                    <strong><?php echo esc_html( $count ); ?></strong>
                    modelo<?php echo $count !== 1 ? 's' : ''; ?> en tu colección
                </span>
            </div>
        </div>

        <?php if ( empty( $product_map ) ) : ?>
            <div class="ed-garaje__empty">
                <div class="ed-garaje__empty-icon">🏎️</div>
                <h3>Tu garaje está vacío</h3>
                <p>Aún no tienes coches en tu colección. Empieza explorando nuestras miniaturas exclusivas.</p>
                <a href="<?php echo esc_url( wc_get_page_permalink( 'shop' ) ); ?>" class="ed-garaje__cta">
                    Explorar tienda →
                </a>
            </div>
        <?php else : ?>
            <div class="ed-garaje__grid">
                <?php foreach ( $product_map as $entry ) :
                    $p      = $entry['product'];
                    $qty    = $entry['qty'];
                    $date   = $entry['date'];
                    $img_id = $p->get_image_id();
                    $img    = $img_id ? wp_get_attachment_image_url( $img_id, 'medium' ) : wc_placeholder_img_src();
                    $cats   = wp_get_post_terms( $p->get_id(), 'product_cat', [ 'fields' => 'names' ] );
                    ?>
                    <article class="ed-garage-card">
                        <div class="ed-garage-card__image">
                            <img src="<?php echo esc_url( $img ); ?>"
                                 alt="<?php echo esc_attr( $p->get_name() ); ?>">
                            <?php if ( $qty > 1 ) : ?>
                                <span class="ed-garage-card__qty">×<?php echo intval( $qty ); ?></span>
                            <?php endif; ?>
                        </div>
                        <div class="ed-garage-card__info">
                            <?php if ( ! empty( $cats ) && ! is_wp_error( $cats ) ) : ?>
                                <div class="ed-garage-card__cat">
                                    <?php echo esc_html( implode( ' · ', array_slice( $cats, 0, 2 ) ) ); ?>
                                </div>
                            <?php endif; ?>
                            <h3 class="ed-garage-card__title"><?php echo esc_html( $p->get_name() ); ?></h3>
                            <?php if ( $date ) : ?>
                                <div class="ed-garage-card__date">
                                    Adquirido <?php echo esc_html( $date->date_i18n( 'd M Y' ) ); ?>
                                </div>
                            <?php endif; ?>
                            <a href="<?php echo esc_url( $p->get_permalink() ); ?>" class="ed-garage-card__link">
                                Ver detalles →
                            </a>
                        </div>
                    </article>
                <?php endforeach; ?>
            </div>
        <?php endif; ?>
    </div>
    <?php
}

add_action( 'wp_head', function () {
    if ( ! is_account_page() ) return;
    ?>
    <style id="ed-garage-css">
    .ed-garaje { font-family: 'Montserrat', sans-serif; color: #fff; }
    .ed-garaje__header {
        margin-bottom: 36px;
        padding-bottom: 24px;
        border-bottom: 1px solid rgba(255,26,26,0.2);
    }
    .ed-garaje__tag {
        font-size: 0.7rem;
        font-weight: 700;
        letter-spacing: 0.22em;
        text-transform: uppercase;
        color: #ff4040;
        margin-bottom: 6px;
    }
    .ed-garaje__title {
        font-size: clamp(1.8rem, 4vw, 2.6rem);
        font-weight: 900;
        line-height: 1;
        letter-spacing: -0.03em;
        margin: 0 0 14px;
        background: linear-gradient(90deg, #ffffff, #ff4040, #ffffff);
        background-size: 200% auto;
        -webkit-background-clip: text;
        background-clip: text;
        -webkit-text-fill-color: transparent;
        animation: edGarShimmer 4s linear infinite;
    }
    @keyframes edGarShimmer { to { background-position: 200% center; } }
    .ed-garaje__stats { color: rgba(255,255,255,0.6); font-size: 0.88rem; }
    .ed-garaje__stats strong { color: #ff4040; font-weight: 800; font-size: 1.1rem; margin-right: 4px; }

    .ed-garaje__grid {
        display: grid;
        grid-template-columns: repeat(auto-fill, minmax(260px, 1fr));
        gap: 22px;
    }

    .ed-garage-card {
        background: linear-gradient(180deg, #141414 0%, #0a0a0a 100%);
        border: 1px solid rgba(255,255,255,0.06);
        border-radius: 16px;
        overflow: hidden;
        transition: transform 0.4s cubic-bezier(0.16,1,0.3,1), border-color 0.4s ease, box-shadow 0.4s ease;
        position: relative;
    }
    .ed-garage-card::before {
        content: "";
        position: absolute;
        bottom: 0;
        left: 0;
        width: 100%;
        height: 3px;
        background: linear-gradient(90deg, #b30000, #ff1a1a);
        transform: scaleX(0);
        transform-origin: left;
        transition: transform 0.4s ease;
        box-shadow: 0 0 14px rgba(255,26,26,0.6);
    }
    .ed-garage-card:hover {
        transform: translateY(-6px);
        border-color: rgba(255,26,26,0.4);
        box-shadow: 0 18px 50px rgba(0,0,0,0.85), 0 0 25px rgba(255,26,26,0.15);
    }
    .ed-garage-card:hover::before { transform: scaleX(1); }
    .ed-garage-card__image {
        position: relative;
        aspect-ratio: 1 / 1;
        background: #0a0a0a;
        overflow: hidden;
    }
    .ed-garage-card__image img {
        width: 100%;
        height: 100%;
        object-fit: cover;
        transition: transform 0.5s ease;
    }
    .ed-garage-card:hover .ed-garage-card__image img { transform: scale(1.06); }
    .ed-garage-card__qty {
        position: absolute;
        top: 12px;
        right: 12px;
        background: rgba(255,26,26,0.95);
        color: #fff;
        padding: 4px 10px;
        border-radius: 999px;
        font-size: 0.75rem;
        font-weight: 800;
        letter-spacing: 0.05em;
        box-shadow: 0 0 12px rgba(255,26,26,0.5);
    }
    .ed-garage-card__info { padding: 18px 20px 20px; }
    .ed-garage-card__cat {
        font-size: 0.65rem;
        font-weight: 700;
        letter-spacing: 0.16em;
        text-transform: uppercase;
        color: rgba(255,255,255,0.4);
        margin-bottom: 6px;
    }
    .ed-garage-card__title {
        font-size: 0.95rem;
        font-weight: 700;
        margin: 0 0 8px;
        line-height: 1.3;
        color: #fff;
    }
    .ed-garage-card__date {
        font-size: 0.72rem;
        color: rgba(255,255,255,0.5);
        margin-bottom: 12px;
    }
    .ed-garage-card__link {
        font-size: 0.7rem;
        font-weight: 700;
        letter-spacing: 0.14em;
        text-transform: uppercase;
        color: #ff4040;
        text-decoration: none;
        transition: color 0.25s ease;
    }
    .ed-garage-card__link:hover { color: #fff; }

    .ed-garaje__empty {
        text-align: center;
        padding: 60px 30px;
        background: rgba(255,255,255,0.02);
        border: 1px dashed rgba(255,26,26,0.3);
        border-radius: 16px;
    }
    .ed-garaje__empty-icon { font-size: 3rem; margin-bottom: 14px; }
    .ed-garaje__empty h3 {
        color: #fff;
        font-size: 1.3rem;
        font-weight: 800;
        margin: 0 0 10px;
    }
    .ed-garaje__empty p {
        color: rgba(255,255,255,0.55);
        margin-bottom: 22px;
        line-height: 1.6;
    }
    .ed-garaje__cta {
        display: inline-block;
        padding: 14px 32px;
        background: linear-gradient(135deg, #b30000, #ff1a1a);
        color: #fff;
        text-decoration: none;
        border-radius: 999px;
        font-size: 0.78rem;
        font-weight: 800;
        letter-spacing: 0.12em;
        text-transform: uppercase;
        box-shadow: 0 8px 24px rgba(179,0,0,0.45);
        transition: all 0.3s ease;
    }
    .ed-garaje__cta:hover {
        transform: translateY(-2px);
        box-shadow: 0 12px 30px rgba(179,0,0,0.6);
    }
    </style>
    <?php
} );

// Flush rewrite rules once after endpoint registration
add_action( 'init', function () {
    if ( get_option( 'ed_garaje_flushed' ) !== '1' ) {
        flush_rewrite_rules();
        update_option( 'ed_garaje_flushed', '1' );
    }
}, 999 );
