'use client';

import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import { collection, query, where, getDocs } from 'firebase/firestore';
import { db } from '@/lib/firebase';
import { User, Product } from '@/types';
import { FaWhatsapp, FaShoppingBag, FaPhone } from 'react-icons/fa';
import Link from 'next/link';

export default function StorePage() {
  const params = useParams();
  const slug = params.slug as string;

  const [storeData, setStoreData] = useState<User | null>(null);
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  useEffect(() => {
    loadStore();
  }, [slug]);

  const loadStore = async () => {
    try {
      // Load store owner data
      const usersQuery = query(collection(db, 'users'), where('storeSlug', '==', slug));
      const usersSnapshot = await getDocs(usersQuery);

      if (usersSnapshot.empty) {
        setLoading(false);
        return;
      }

      const userData = usersSnapshot.docs[0].data() as User;
      setStoreData(userData);

      // Load products
      const productsQuery = query(collection(db, 'products'), where('ownerId', '==', userData.id));
      const productsSnapshot = await getDocs(productsQuery);
      const productsData = productsSnapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data(),
      })) as Product[];

      setProducts(productsData);
      setLoading(false);
    } catch (error) {
      console.error('Error loading store:', error);
      setLoading(false);
    }
  };

  const handleWhatsAppOrder = (product: Product) => {
    const message = encodeURIComponent(
      `Bonjour! Je suis intéressé par votre produit: ${product.name} (${product.price} FCFA)`
    );
    const whatsappNumber = storeData?.whatsappNumber?.replace(/\D/g, '');
    const url = `https://wa.me/${whatsappNumber}?text=${message}`;
    window.open(url, '_blank');
  };

  const categories = ['all', ...Array.from(new Set(products.map(p => p.category)))];
  const filteredProducts = selectedCategory === 'all'
    ? products
    : products.filter(p => p.category === selectedCategory);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Chargement de la boutique...</p>
        </div>
      </div>
    );
  }

  if (!storeData) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <FaShoppingBag className="text-gray-300 text-6xl mx-auto mb-4" />
          <h1 className="text-2xl font-bold text-gray-900 mb-2">Boutique introuvable</h1>
          <p className="text-gray-600 mb-6">Cette boutique n'existe pas ou a été supprimée.</p>
          <Link href="/" className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition inline-block">
            Retour à l'accueil
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Store Header */}
      <div className="bg-gradient-to-r from-blue-600 to-blue-700 text-white py-12">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <div className="w-24 h-24 bg-white rounded-full flex items-center justify-center mx-auto mb-4">
              <FaShoppingBag className="text-blue-600 text-4xl" />
            </div>
            <h1 className="text-4xl font-bold mb-3">{storeData.businessName}</h1>
            <p className="text-xl text-blue-100 mb-4">{storeData.businessDescription}</p>
            {storeData.whatsappNumber && (
              <a
                href={`https://wa.me/${storeData.whatsappNumber.replace(/\D/g, '')}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center space-x-2 bg-green-500 text-white px-6 py-3 rounded-full hover:bg-green-600 transition"
              >
                <FaWhatsapp className="text-xl" />
                <span>Contactez-nous sur WhatsApp</span>
              </a>
            )}
          </div>
        </div>
      </div>

      {/* Products Section */}
      <div className="container mx-auto px-4 py-12">
        {/* Category Filter */}
        {categories.length > 1 && (
          <div className="mb-8 flex flex-wrap gap-2 justify-center">
            {categories.map(category => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-6 py-2 rounded-full font-medium transition ${
                  selectedCategory === category
                    ? 'bg-blue-600 text-white'
                    : 'bg-white text-gray-700 hover:bg-gray-100'
                }`}
              >
                {category === 'all' ? 'Tous les produits' : category.charAt(0).toUpperCase() + category.slice(1)}
              </button>
            ))}
          </div>
        )}

        {/* Products Grid */}
        {filteredProducts.length === 0 ? (
          <div className="text-center py-12">
            <FaShoppingBag className="text-gray-300 text-6xl mx-auto mb-4" />
            <p className="text-xl text-gray-600">Aucun produit disponible pour le moment</p>
          </div>
        ) : (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 max-w-7xl mx-auto">
            {filteredProducts.map(product => (
              <div key={product.id} className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition">
                <div className="relative pb-[75%]">
                  <img
                    src={product.imageURL || '/placeholder.png'}
                    alt={product.name}
                    className="absolute inset-0 w-full h-full object-cover"
                  />
                </div>
                <div className="p-4">
                  <h3 className="font-semibold text-lg mb-2 line-clamp-2">{product.name}</h3>
                  <p className="text-gray-600 text-sm mb-3 line-clamp-2">{product.description}</p>
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-blue-600 font-bold text-xl">{product.price} FCFA</span>
                    <span className="text-xs text-gray-500 bg-gray-100 px-2 py-1 rounded">
                      {product.category}
                    </span>
                  </div>
                  {storeData.whatsappNumber ? (
                    <button
                      onClick={() => handleWhatsAppOrder(product)}
                      className="w-full bg-green-500 text-white py-3 rounded-lg font-semibold hover:bg-green-600 transition flex items-center justify-center space-x-2"
                    >
                      <FaWhatsapp className="text-xl" />
                      <span>Commander</span>
                    </button>
                  ) : (
                    <button
                      disabled
                      className="w-full bg-gray-300 text-gray-500 py-3 rounded-lg font-semibold cursor-not-allowed"
                    >
                      Contact non disponible
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-400 py-8 mt-12">
        <div className="container mx-auto px-4 text-center">
          <p className="mb-2">Boutique créée avec</p>
          <Link href="/" className="text-blue-400 font-semibold hover:text-blue-300">
            Boutik Express
          </Link>
          <p className="mt-4 text-sm">&copy; 2025 Boutik Express. Tous droits réservés.</p>
        </div>
      </footer>
    </div>
  );
}
