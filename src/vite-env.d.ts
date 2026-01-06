/// <reference types="vite/client" />

interface ImportMetaEnv {
    readonly VITE_WC_API_URL?: string
    readonly VITE_WC_CONSUMER_KEY?: string
    readonly VITE_WC_CONSUMER_SECRET?: string
    readonly VITE_GA_ID?: string
    readonly VITE_META_PIXEL_ID?: string
    readonly VITE_STRIPE_KEY?: string
    readonly VITE_PAYPAL_CLIENT_ID?: string
    readonly VITE_ENVIRONMENT?: string
}

interface ImportMeta {
    readonly env: ImportMetaEnv
}
