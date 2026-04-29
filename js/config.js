/**
 * STYLO — Frontend Config
 * ─────────────────────────────────────────────────────────────
 *  ✅  RAZORPAY_KEY_ID   → Safe to use in frontend (public key)
 *  🚫  RAZORPAY_KEY_SECRET → NEVER expose here (backend only)
 *
 *  In production, replace the key_id with your live key:
 *  rzp_live_XXXXXXXXXXXXXXXX
 * ─────────────────────────────────────────────────────────────
 */

const CONFIG = {
  app: {
    name: 'STYLO Fashion',
    currency: 'INR',
    env: 'development',         // change to 'production' when going live
  },

  razorpay: {
    key_id: 'rzp_test_SjM0wZi2Kvfw3p',   // ✅ Public Key ID (safe for frontend)
    // key_secret → DO NOT add here. Use only in backend/server.
    currency: 'INR',
    theme_color: '#7c5cfc',
    company_name: 'STYLO Fashion',
    description: 'Premium Clothing Store',
    logo: 'data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><text y=".9em" font-size="90">👗</text></svg>',
  },

  shipping: {
    free_above: 999,      // Free shipping above ₹999
    charge: 79,           // Shipping charge in ₹
  },

  tax: {
    gst_percent: 0,       // Set GST % if applicable
  }
};

// Freeze to prevent accidental mutation
Object.freeze(CONFIG);
Object.freeze(CONFIG.app);
Object.freeze(CONFIG.razorpay);
Object.freeze(CONFIG.shipping);
