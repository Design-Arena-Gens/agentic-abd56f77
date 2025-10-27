'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { useAuth } from '@/context/AuthContext';
import { collection, query, where, getDocs, deleteDoc, doc } from 'firebase/firestore';
import { db } from '@/lib/firebase';
import { Product } from '@/types';
import { FaShoppingBag, FaPlus, FaEdit, FaTrash, FaStore, FaCog, FaSignOutAlt, FaWhatsapp, FaCopy, FaEye } from 'react-icons/fa';

export default function Dashboard() {
  const { user, userData, loading, logout } = useAuth();
  const router = useRouter();
  const [products, setProducts] = useState<Product[]>([]);
  const [loadingProducts, setLoadingProducts] = useState(true);
  const [activeTab, setActiveTab] = useState<'products' | 'store' | 'settings'>('products');
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!loading && !user) {
      router.push('/login');
    }
  }, [user, loading, router]);

  useEffect(() => {
    if (user) {
      loadProducts();
    }
  }, [user]);

  const loadProducts = async () => {
    if (!user) return;

    setLoadingProducts(true);
    try {
      const q = query(collection(db, 'products'), where('ownerId', '==', user.uid));
      const querySnapshot = await getDocs(q);
      const productsData = querySnapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data(),
      })) as Product[];
      setProducts(productsData);
    } catch (error) {
      console.error('Error loading products:', error);
    } finally {
      setLoadingProducts(false);
    }
  };

  const handleDeleteProduct = async (productId: string) => {
    if (!confirm('Êtes-vous sûr de vouloir supprimer ce produit ?')) return;

    try {
      await deleteDoc(doc(db, 'products', productId));
      setProducts(products.filter(p => p.id !== productId));
    } catch (error) {
      console.error('Error deleting product:', error);
      alert('Erreur lors de la suppression du produit');
    }
  };

  const handleLogout = async () => {
    await logout();
    router.push('/');
  };

  const storeUrl = userData?.storeSlug ? `${window.location.origin}/store/${userData.storeSlug}` : '';

  const copyToClipboard = () => {
    navigator.clipboard.writeText(storeUrl);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  if (loading || !userData) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Chargement...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Sidebar */}
      <div className="fixed inset-y-0 left-0 w-64 bg-white shadow-lg">
        <div className="flex items-center space-x-2 p-6 border-b">
          <FaShoppingBag className="text-blue-600 text-2xl" />
          <span className="text-xl font-bold text-gray-900">Boutik Express</span>
        </div>

        <nav className="p-4 space-y-2">
          <button
            onClick={() => setActiveTab('products')}
            className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg transition ${
              activeTab === 'products' ? 'bg-blue-50 text-blue-600' : 'text-gray-700 hover:bg-gray-50'
            }`}
          >
            <FaShoppingBag />
            <span>Mes produits</span>
          </button>

          <button
            onClick={() => setActiveTab('store')}
            className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg transition ${
              activeTab === 'store' ? 'bg-blue-50 text-blue-600' : 'text-gray-700 hover:bg-gray-50'
            }`}
          >
            <FaStore />
            <span>Ma boutique</span>
          </button>

          <button
            onClick={() => setActiveTab('settings')}
            className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg transition ${
              activeTab === 'settings' ? 'bg-blue-50 text-blue-600' : 'text-gray-700 hover:bg-gray-50'
            }`}
          >
            <FaCog />
            <span>Paramètres</span>
          </button>
        </nav>

        <div className="absolute bottom-0 w-full p-4 border-t">
          <div className="mb-4">
            <p className="text-sm text-gray-600">{userData.name}</p>
            <p className="text-xs text-gray-500">{userData.email}</p>
          </div>
          <button
            onClick={handleLogout}
            className="w-full flex items-center space-x-2 text-red-600 hover:bg-red-50 px-4 py-2 rounded-lg transition"
          >
            <FaSignOutAlt />
            <span>Se déconnecter</span>
          </button>
        </div>
      </div>

      {/* Main Content */}
      <div className="ml-64 p-8">
        {activeTab === 'products' && (
          <div>
            <div className="flex justify-between items-center mb-8">
              <div>
                <h1 className="text-3xl font-bold text-gray-900">Mes produits</h1>
                <p className="text-gray-600 mt-2">
                  {products.length} / {userData.plan === 'free' ? '10' : '∞'} produits
                </p>
              </div>
              <Link
                href="/dashboard/add-product"
                className="bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-700 transition flex items-center space-x-2"
              >
                <FaPlus />
                <span>Ajouter un produit</span>
              </Link>
            </div>

            {loadingProducts ? (
              <div className="text-center py-12">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
              </div>
            ) : products.length === 0 ? (
              <div className="text-center py-12 bg-white rounded-lg">
                <FaShoppingBag className="text-gray-300 text-6xl mx-auto mb-4" />
                <p className="text-xl text-gray-600 mb-4">Aucun produit pour le moment</p>
                <Link
                  href="/dashboard/add-product"
                  className="inline-block bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-700 transition"
                >
                  Ajouter votre premier produit
                </Link>
              </div>
            ) : (
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {products.map((product) => (
                  <div key={product.id} className="bg-white rounded-lg shadow-md overflow-hidden">
                    <img
                      src={product.imageURL || '/placeholder.png'}
                      alt={product.name}
                      className="w-full h-48 object-cover"
                    />
                    <div className="p-4">
                      <h3 className="font-semibold text-lg mb-2">{product.name}</h3>
                      <p className="text-gray-600 text-sm mb-2 line-clamp-2">{product.description}</p>
                      <p className="text-blue-600 font-bold text-xl mb-4">{product.price} FCFA</p>
                      <div className="flex space-x-2">
                        <Link
                          href={`/dashboard/edit-product/${product.id}`}
                          className="flex-1 bg-blue-50 text-blue-600 py-2 rounded-lg hover:bg-blue-100 transition flex items-center justify-center space-x-1"
                        >
                          <FaEdit />
                          <span>Modifier</span>
                        </Link>
                        <button
                          onClick={() => handleDeleteProduct(product.id)}
                          className="flex-1 bg-red-50 text-red-600 py-2 rounded-lg hover:bg-red-100 transition flex items-center justify-center space-x-1"
                        >
                          <FaTrash />
                          <span>Supprimer</span>
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {activeTab === 'store' && (
          <div>
            <h1 className="text-3xl font-bold text-gray-900 mb-8">Ma boutique</h1>

            <div className="bg-white rounded-lg shadow-md p-6 mb-6">
              <h2 className="text-xl font-semibold mb-4">Lien de votre boutique</h2>
              <div className="flex items-center space-x-2">
                <input
                  type="text"
                  value={storeUrl}
                  readOnly
                  className="flex-1 px-4 py-3 border border-gray-300 rounded-lg bg-gray-50"
                />
                <button
                  onClick={copyToClipboard}
                  className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition flex items-center space-x-2"
                >
                  <FaCopy />
                  <span>{copied ? 'Copié !' : 'Copier'}</span>
                </button>
              </div>
              <Link
                href={`/store/${userData.storeSlug}`}
                target="_blank"
                className="mt-4 inline-flex items-center space-x-2 text-blue-600 hover:text-blue-700"
              >
                <FaEye />
                <span>Voir ma boutique</span>
              </Link>
            </div>

            <div className="bg-white rounded-lg shadow-md p-6">
              <h2 className="text-xl font-semibold mb-4">Informations de la boutique</h2>
              <div className="space-y-4">
                <div>
                  <p className="text-gray-600 text-sm">Nom de la boutique</p>
                  <p className="font-semibold">{userData.businessName}</p>
                </div>
                <div>
                  <p className="text-gray-600 text-sm">Description</p>
                  <p className="font-semibold">{userData.businessDescription}</p>
                </div>
                {userData.whatsappNumber && (
                  <div>
                    <p className="text-gray-600 text-sm">WhatsApp</p>
                    <p className="font-semibold">{userData.whatsappNumber}</p>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}

        {activeTab === 'settings' && (
          <div>
            <h1 className="text-3xl font-bold text-gray-900 mb-8">Paramètres</h1>

            <div className="bg-white rounded-lg shadow-md p-6 mb-6">
              <h2 className="text-xl font-semibold mb-4">Profil</h2>
              <div className="space-y-4">
                <div>
                  <label className="block text-gray-700 font-medium mb-2">Nom</label>
                  <p className="px-4 py-3 bg-gray-50 rounded-lg">{userData.name}</p>
                </div>
                <div>
                  <label className="block text-gray-700 font-medium mb-2">Email</label>
                  <p className="px-4 py-3 bg-gray-50 rounded-lg">{userData.email}</p>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-lg shadow-md p-6">
              <h2 className="text-xl font-semibold mb-4">Plan</h2>
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-semibold text-lg">Plan {userData.plan === 'free' ? 'Gratuit' : 'Premium'}</p>
                  <p className="text-gray-600 text-sm">
                    {userData.plan === 'free' ? 'Jusqu\'à 10 produits' : 'Produits illimités'}
                  </p>
                </div>
                {userData.plan === 'free' && (
                  <button className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition">
                    Passer au Premium
                  </button>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
