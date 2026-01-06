import { Product } from '@/types'

export const mockProducts: Product[] = [
    {
        id: 1,
        name: "Crochet Bucket Hat - Sunshine",
        slug: "crochet-bucket-hat-sunshine",
        description: "<p>Handcrafted crochet bucket hat perfect for sunny days. Made with premium cotton yarn.</p>",
        short_description: "Handcrafted crochet bucket hat in vibrant yellow",
        price: "45.00",
        regular_price: "45.00",
        sale_price: "",
        stock_status: "instock",
        categories: [{ id: 1, name: "Accessories", slug: "accessories" }],
        images: [
            { src: "https://images.unsplash.com/photo-1588850561407-ed78c282e89b?w=800", alt: "Crochet Bucket Hat" }
        ],
        average_rating: "4.5",
        rating_count: 12,
        on_sale: false,
        featured: true
    },
    {
        id: 2,
        name: "Crochet Tote Bag - Ocean",
        slug: "crochet-tote-bag-ocean",
        description: "<p>Spacious handmade crochet tote bag. Perfect for beach days or daily use.</p>",
        short_description: "Large crochet tote in ocean blue",
        price: "65.00",
        regular_price: "75.00",
        sale_price: "65.00",
        stock_status: "instock",
        categories: [{ id: 1, name: "Accessories", slug: "accessories" }],
        images: [
            { src: "https://images.unsplash.com/photo-1590874103328-eac38a683ce7?w=800", alt: "Crochet Tote Bag" }
        ],
        average_rating: "5.0",
        rating_count: 8,
        on_sale: true,
        featured: true
    },
    {
        id: 3,
        name: "Crochet Cardigan - Sunset",
        slug: "crochet-cardigan-sunset",
        description: "<p>Cozy oversized crochet cardigan in warm sunset tones. One size fits most.</p>",
        short_description: "Oversized crochet cardigan in warm tones",
        price: "120.00",
        regular_price: "120.00",
        sale_price: "",
        stock_status: "instock",
        categories: [{ id: 2, name: "Clothing", slug: "clothing" }],
        images: [
            { src: "https://images.unsplash.com/photo-1434389677669-e08b4cac3105?w=800", alt: "Crochet Cardigan" }
        ],
        average_rating: "4.8",
        rating_count: 15,
        on_sale: false,
        featured: true
    },
    {
        id: 4,
        name: "Crochet Crop Top - Lavender",
        slug: "crochet-crop-top-lavender",
        description: "<p>Trendy crochet crop top perfect for summer. Adjustable tie straps.</p>",
        short_description: "Stylish lavender crochet crop top",
        price: "55.00",
        regular_price: "55.00",
        sale_price: "",
        stock_status: "instock",
        categories: [{ id: 2, name: "Clothing", slug: "clothing" }],
        images: [
            { src: "https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?w=800", alt: "Crochet Crop Top" }
        ],
        average_rating: "4.7",
        rating_count: 20,
        on_sale: false,
        featured: false
    },
    {
        id: 5,
        name: "Crochet Beach Cover Up",
        slug: "crochet-beach-cover-up",
        description: "<p>Lightweight crochet beach cover up with tassels. Breathable and stylish.</p>",
        short_description: "Breezy beach cover up with tassels",
        price: "85.00",
        regular_price: "95.00",
        sale_price: "85.00",
        stock_status: "instock",
        categories: [{ id: 2, name: "Clothing", slug: "clothing" }],
        images: [
            { src: "https://images.unsplash.com/photo-1571513800374-df1bbe650e56?w=800", alt: "Beach Cover Up" }
        ],
        average_rating: "4.6",
        rating_count: 10,
        on_sale: true,
        featured: false
    },
    {
        id: 6,
        name: "Crochet Headband - Multi",
        slug: "crochet-headband-multi",
        description: "<p>Colorful crochet headband with flower detail. Stretchy and comfortable.</p>",
        short_description: "Colorful crochet headband",
        price: "25.00",
        regular_price: "25.00",
        sale_price: "",
        stock_status: "instock",
        categories: [{ id: 1, name: "Accessories", slug: "accessories" }],
        images: [
            { src: "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=800", alt: "Crochet Headband" }
        ],
        average_rating: "4.3",
        rating_count: 7,
        on_sale: false,
        featured: false
    }
]
