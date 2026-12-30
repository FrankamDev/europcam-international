
export interface Category {
    id: number;
    slug: string;
    name: string;
    description: string;
    image: string;
}

export interface Product {
    id: number;
    slug: string;
    name: string;
    description: string;
    price: number | null;
    oldPrice?: number;
    image: string;
    category: string;
    inStock: boolean;
    requiresQuote: boolean;
    featured: boolean;
}

export const categories: Category[] = [
    {
        id: 1,
        slug: "automobile",
        name: "Automobile",
        description: "Véhicules neufs et d'occasion, importation et négoce.",
        image: "/images/categories/automobile.jpg",
    },
    {
        id: 2,
        slug: "vins-spiritueux",
        name: "Vins & Spiritueux",
        description: "Champagnes, vins, whiskys et liqueurs.",
        image: "/images/categories/vins-spiritueux.jpg",
    },
    {
        id: 3,
        slug: "commerce-general",
        name: "Commerce général",
        description: "Produits de consommation, équipements et fournitures.",
        image: "/images/categories/commerce-general.jpg",
    },
    {
        id: 4,
        slug: "import-export",
        name: "Import-export & distribution",
        description: "Négoce, représentation et distribution.",
        image: "/images/categories/import-export.jpg",
    },
];

export const products: Product[] = [
    {
        id: 1,
        slug: "moet-chandon-brut-imperial",
        name: "Moët & Chandon Brut Impérial 75 cl",
        description: "Champagne Brut Impérial, bouteille de 75 cl.",
        price: 42000,
        image: "/images/products/moet-chandon.jpg",
        category: "vins-spiritueux",
        inStock: true,
        requiresQuote: false,
        featured: true,
    },
    {
        id: 2,
        slug: "johnnie-walker-black-label",
        name: "Johnnie Walker Black Label 70 cl",
        description: "Whisky Black Label, bouteille de 70 cl.",
        price: 28500,
        image: "/images/products/johnnie-walker.jpg",
        category: "vins-spiritueux",
        inStock: true,
        requiresQuote: false,
        featured: true,
    },
    {
        id: 3,
        slug: "samsung-smart-tv-55",
        name: 'Smart TV Samsung 55" 4K UHD',
        description: "Téléviseur Samsung 55 pouces avec résolution 4K UHD.",
        price: 295000,
        image: "/images/products/samsung-tv.jpg",
        category: "commerce-general",
        inStock: true,
        requiresQuote: false,
        featured: true,
    },
    {
        id: 4,
        slug: "toyota-land-cruiser-prado",
        name: "Toyota Land Cruiser Prado",
        description: "Véhicule neuf disponible sur demande de devis.",
        price: null,
        image: "/images/products/toyota-prado.jpg",
        category: "automobile",
        inStock: false,
        requiresQuote: true,
        featured: true,
    },
];

export const formatPrice = (price: number) =>
    new Intl.NumberFormat("fr-FR").format(price) + " FCFA";
