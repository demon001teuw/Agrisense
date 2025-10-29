import { useState } from "react";
import { ShoppingCart, Star, Truck, Shield, Heart, Plus, Minus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { toast } from "sonner";

interface ShopProps {
  language: string;
}

const translations = {
  fr: {
    title: "Boutique AgriSen",
    subtitle: "Découvrez nos produits agricoles de qualité",
    addToCart: "Ajouter au panier",
    buyNow: "Acheter maintenant",
    categories: "Catégories",
    featured: "Produits phares",
    seeds: "Semences",
    fertilizers: "Engrais",
    pesticides: "Pesticides",
    tools: "Outils",
    organic: "Bio",
    freeShipping: "Livraison gratuite",
    securePayment: "Paiement sécurisé",
    qualityGuarantee: "Garantie qualité",
    inStock: "En stock",
    outOfStock: "Rupture de stock",
    reviews: "avis",
    rating: "Note",
    price: "Prix",
    description: "Description",
  },
  en: {
    title: "AgriSen Shop",
    subtitle: "Discover our quality agricultural products",
    addToCart: "Add to Cart",
    buyNow: "Buy Now",
    categories: "Categories",
    featured: "Featured Products",
    seeds: "Seeds",
    fertilizers: "Fertilizers",
    pesticides: "Pesticides",
    tools: "Tools",
    organic: "Organic",
    freeShipping: "Free Shipping",
    securePayment: "Secure Payment",
    qualityGuarantee: "Quality Guarantee",
    inStock: "In Stock",
    outOfStock: "Out of Stock",
    reviews: "reviews",
    rating: "Rating",
    price: "Price",
    description: "Description",
  },
  wo: {
    title: "Boutique AgriSen",
    subtitle: "Gis ay mbir yi ñu am ci",
    addToCart: "Yokk ci panje",
    buyNow: "Jënd mi",
    categories: "Xise",
    featured: "Mbir yi ñu wax",
    seeds: "Mbir",
    fertilizers: "Loxo",
    pesticides: "Pesticides",
    tools: "Jumtukaay",
    organic: "Bio",
    freeShipping: "Joxe ñu amul",
    securePayment: "Joxe bu amul",
    qualityGuarantee: "Garantie qualité",
    inStock: "Am nañu",
    outOfStock: "Amul nañu",
    reviews: "xalaat",
    rating: "Xise",
    price: "Prix",
    description: "Tegtal",
  },
  ff: {
    title: "Boutique AgriSen",
    subtitle: "Humpitu golle men ɗee",
    addToCart: "Ɓeydu e karolle",
    buyNow: "Sooda jooni",
    categories: "Leɗɗe",
    featured: "Golle koɗolle",
    seeds: "Aawɗe",
    fertilizers: "Toɓɓere",
    pesticides: "Pesticides",
    tools: "Kuutorɗe",
    organic: "Organic",
    freeShipping: "Nelal ko ɗum alaa humpitugol",
    securePayment: "Nelal hisingol",
    qualityGuarantee: "Humpitugol golle",
    inStock: "E nokku",
    outOfStock: "Ɗum alaa e nokku",
    reviews: "jiytugol",
    rating: "Jiytugol",
    price: "Coggu",
    description: "Cifol",
  },
};

const products = [
  {
    id: 1,
    name: "Semences de Maïs Hybride",
    nameWo: "Mbir Màas Hybride",
    nameFf: "Aawɗe màas hybride",
    price: 25000,
    originalPrice: 30000,
    rating: 4.8,
    reviews: 124,
    image: "/api/placeholder/300/200",
    category: "seeds",
    inStock: true,
    organic: true,
    description: "Semences de maïs hybride haute performance, résistantes aux maladies",
    features: ["Résistant aux maladies", "Rendement élevé", "Maturité précoce"],
  },
  {
    id: 2,
    name: "Engrais Organique 50kg",
    nameWo: "Loxo Organik 50kg",
    nameFf: "Toɓɓere organik 50kg",
    price: 45000,
    rating: 4.6,
    reviews: 89,
    image: "/api/placeholder/300/200",
    category: "fertilizers",
    inStock: true,
    organic: true,
    description: "Engrais organique naturel enrichi en nutriments essentiels",
    features: ["100% organique", "Riche en nutriments", "Améliore la structure du sol"],
  },
  {
    id: 3,
    name: "Pulvérisateur Électrique",
    nameWo: "Pulvérisateur Elektrik",
    nameFf: "Pulvérisateur elektrik",
    price: 150000,
    originalPrice: 180000,
    rating: 4.9,
    reviews: 67,
    image: "/api/placeholder/300/200",
    category: "tools",
    inStock: true,
    organic: false,
    description: "Pulvérisateur électrique professionnel pour traitements phytosanitaires",
    features: ["Batterie longue durée", "Régulation de débit", "Réservoir 20L"],
  },
  {
    id: 4,
    name: "Semences d'Arachide",
    nameWo: "Mbir Arachide",
    nameFf: "Aawɗe arachide",
    price: 18000,
    rating: 4.7,
    reviews: 156,
    image: "/api/placeholder/300/200",
    category: "seeds",
    inStock: true,
    organic: true,
    description: "Variété d'arachide résistante aux maladies et adaptée au climat africain",
    features: ["Résistante aux maladies", "Haute teneur en huile", "Adaptée au climat local"],
  },
  {
    id: 5,
    name: "Pesticide Biologique",
    nameWo: "Pesticide Biologik",
    nameFf: "Pesticide biologik",
    price: 35000,
    rating: 4.5,
    reviews: 43,
    image: "/api/placeholder/300/200",
    category: "pesticides",
    inStock: false,
    organic: true,
    description: "Pesticide biologique à base de neem pour protection naturelle des cultures",
    features: ["100% biologique", "Sans résidus", "Efficace contre parasites"],
  },
  {
    id: 6,
    name: "Outils de Jardinage Complet",
    nameWo: "Jumtukaay Jar Dinañu",
    nameFf: "Kuutorɗe nammbugol timmunde",
    price: 85000,
    originalPrice: 100000,
    rating: 4.8,
    reviews: 92,
    image: "/api/placeholder/300/200",
    category: "tools",
    inStock: true,
    organic: false,
    description: "Set complet d'outils de jardinage professionnels de qualité supérieure",
    features: ["Acier trempé", "Poignées ergonomiques", "Garantie 2 ans"],
  },
];

export function Shop({ language }: ShopProps) {
  const t = translations[language as keyof typeof translations] || translations.fr;
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [cart, setCart] = useState<{ [key: number]: number }>({});

  const categories = [
    { id: "all", label: "Tous", icon: "🛒" },
    { id: "seeds", label: t.seeds, icon: "🌱" },
    { id: "fertilizers", label: t.fertilizers, icon: "🌿" },
    { id: "pesticides", label: t.pesticides, icon: "🧪" },
    { id: "tools", label: t.tools, icon: "🔧" },
  ];

  const filteredProducts = selectedCategory === "all"
    ? products
    : products.filter(product => product.category === selectedCategory);

  const addToCart = (productId: number) => {
    setCart(prev => ({
      ...prev,
      [productId]: (prev[productId] || 0) + 1
    }));
    toast.success("Produit ajouté au panier!");
  };

  const updateQuantity = (productId: number, quantity: number) => {
    if (quantity <= 0) {
      const newCart = { ...cart };
      delete newCart[productId];
      setCart(newCart);
    } else {
      setCart(prev => ({
        ...prev,
        [productId]: quantity
      }));
    }
  };

  const getProductName = (product: any) => {
    switch (language) {
      case 'wo': return product.nameWo || product.name;
      case 'ff': return product.nameFf || product.name;
      default: return product.name;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-blue-50 to-purple-50 p-4 space-y-6">
      {/* Header */}
      <div className="text-center mb-8 pt-4">
        <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-r from-green-500 to-blue-500 rounded-full mb-4 shadow-lg">
          <ShoppingCart className="h-8 w-8 text-white" />
        </div>
        <h1 className="text-3xl font-bold text-foreground mb-2 bg-gradient-to-r from-green-600 to-blue-600 bg-clip-text text-transparent">{t.title}</h1>
        <p className="text-base text-muted-foreground max-w-md mx-auto">{t.subtitle}</p>
      </div>

      {/* Features */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        <Card className="p-4 bg-white/80 backdrop-blur-sm border-green-200">
          <div className="flex items-center gap-3">
            <Truck className="h-8 w-8 text-green-600" />
            <div>
              <h3 className="font-semibold text-foreground">{t.freeShipping}</h3>
              <p className="text-sm text-muted-foreground">À partir de 50.000 FCFA</p>
            </div>
          </div>
        </Card>
        <Card className="p-4 bg-white/80 backdrop-blur-sm border-blue-200">
          <div className="flex items-center gap-3">
            <Shield className="h-8 w-8 text-blue-600" />
            <div>
              <h3 className="font-semibold text-foreground">{t.securePayment}</h3>
              <p className="text-sm text-muted-foreground">Paiement 100% sécurisé</p>
            </div>
          </div>
        </Card>
        <Card className="p-4 bg-white/80 backdrop-blur-sm border-purple-200">
          <div className="flex items-center gap-3">
            <Heart className="h-8 w-8 text-purple-600" />
            <div>
              <h3 className="font-semibold text-foreground">{t.qualityGuarantee}</h3>
              <p className="text-sm text-muted-foreground">Produits certifiés</p>
            </div>
          </div>
        </Card>
      </div>

      {/* Categories */}
      <div className="mb-6">
        <h2 className="text-xl font-bold text-foreground mb-4">{t.categories}</h2>
        <div className="flex gap-2 overflow-x-auto pb-2">
          {categories.map((category) => (
            <Button
              key={category.id}
              variant={selectedCategory === category.id ? "default" : "outline"}
              onClick={() => setSelectedCategory(category.id)}
              className={`whitespace-nowrap px-4 py-2 rounded-full ${
                selectedCategory === category.id
                  ? "bg-gradient-to-r from-green-500 to-blue-500 text-white shadow-lg"
                  : "hover:bg-gradient-to-r hover:from-green-50 hover:to-blue-50"
              }`}
            >
              <span className="mr-2">{category.icon}</span>
              {category.label}
            </Button>
          ))}
        </div>
      </div>

      {/* Products Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {filteredProducts.map((product) => (
          <Card key={product.id} className="p-6 bg-white/95 backdrop-blur-sm shadow-xl border-0 hover:shadow-2xl transition-all duration-300">
            <div className="space-y-4">
              {/* Product Image */}
              <div className="relative">
                <img
                  src={product.image}
                  alt={getProductName(product)}
                  className="w-full h-48 object-cover rounded-xl shadow-lg"
                />
                {product.organic && (
                  <Badge className="absolute top-2 left-2 bg-green-500 text-white">
                    {t.organic}
                  </Badge>
                )}
                {product.originalPrice && (
                  <Badge className="absolute top-2 right-2 bg-red-500 text-white">
                    -{Math.round((1 - product.price / product.originalPrice) * 100)}%
                  </Badge>
                )}
              </div>

              {/* Product Info */}
              <div>
                <h3 className="text-xl font-bold text-foreground mb-2">{getProductName(product)}</h3>
                <p className="text-sm text-muted-foreground mb-3">{product.description}</p>

                {/* Rating */}
                <div className="flex items-center gap-2 mb-3">
                  <div className="flex items-center">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className={`h-4 w-4 ${
                          i < Math.floor(product.rating)
                            ? "text-yellow-400 fill-current"
                            : "text-gray-300"
                        }`}
                      />
                    ))}
                  </div>
                  <span className="text-sm text-muted-foreground">
                    {product.rating} ({product.reviews} {t.reviews})
                  </span>
                </div>

                {/* Features */}
                <div className="flex flex-wrap gap-1 mb-4">
                  {product.features.slice(0, 2).map((feature, index) => (
                    <Badge key={index} variant="secondary" className="text-xs">
                      {feature}
                    </Badge>
                  ))}
                </div>

                {/* Price */}
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-2">
                    <span className="text-2xl font-bold text-foreground">
                      {product.price.toLocaleString()} FCFA
                    </span>
                    {product.originalPrice && (
                      <span className="text-lg text-muted-foreground line-through">
                        {product.originalPrice.toLocaleString()} FCFA
                      </span>
                    )}
                  </div>
                  <Badge variant={product.inStock ? "default" : "destructive"}>
                    {product.inStock ? t.inStock : t.outOfStock}
                  </Badge>
                </div>

                {/* Actions */}
                {product.inStock && (
                  <div className="flex gap-2">
                    {cart[product.id] ? (
                      <div className="flex items-center gap-2 flex-1">
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => updateQuantity(product.id, cart[product.id] - 1)}
                        >
                          <Minus className="h-4 w-4" />
                        </Button>
                        <span className="font-semibold min-w-[2rem] text-center">
                          {cart[product.id]}
                        </span>
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => updateQuantity(product.id, cart[product.id] + 1)}
                        >
                          <Plus className="h-4 w-4" />
                        </Button>
                      </div>
                    ) : (
                      <Button
                        onClick={() => addToCart(product.id)}
                        className="flex-1 bg-gradient-to-r from-green-500 to-blue-500 hover:from-green-600 hover:to-blue-600 text-white shadow-lg"
                      >
                        <ShoppingCart className="h-4 w-4 mr-2" />
                        {t.addToCart}
                      </Button>
                    )}
                    <Button
                      variant="outline"
                      className="border-green-500 text-green-600 hover:bg-green-50"
                    >
                      {t.buyNow}
                    </Button>
                  </div>
                )}
              </div>
            </div>
          </Card>
        ))}
      </div>

      {/* Cart Summary */}
      {Object.keys(cart).length > 0 && (
        <Card className="p-6 bg-gradient-to-r from-green-500 to-blue-500 text-white shadow-xl sticky bottom-4">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-lg font-bold">Panier ({Object.values(cart).reduce((a, b) => a + b, 0)} articles)</h3>
              <p className="text-green-100">
                Total: {Object.entries(cart).reduce((total, [id, qty]) => {
                  const product = products.find(p => p.id === parseInt(id));
                  return total + (product?.price || 0) * qty;
                }, 0).toLocaleString()} FCFA
              </p>
            </div>
            <Button className="bg-white text-green-600 hover:bg-gray-100 shadow-lg">
              Commander
            </Button>
          </div>
        </Card>
      )}
    </div>
  );
}