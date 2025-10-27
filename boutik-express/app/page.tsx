import Link from "next/link";
import { FaShoppingBag, FaWhatsapp, FaRocket, FaMobileAlt, FaChartLine } from "react-icons/fa";

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-white">
      {/* Header */}
      <header className="bg-white shadow-sm">
        <div className="container mx-auto px-4 py-4 flex justify-between items-center">
          <div className="flex items-center space-x-2">
            <FaShoppingBag className="text-blue-600 text-2xl" />
            <span className="text-2xl font-bold text-gray-900">Boutik Express</span>
          </div>
          <div className="space-x-4">
            <Link href="/login" className="text-gray-600 hover:text-gray-900 font-medium">
              Se connecter
            </Link>
            <Link
              href="/register"
              className="bg-blue-600 text-white px-6 py-2 rounded-full hover:bg-blue-700 transition"
            >
              Créer ma boutique
            </Link>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="container mx-auto px-4 py-20 text-center">
        <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6">
          Votre boutique en ligne,
          <span className="text-blue-600"> en 5 minutes</span>
        </h1>
        <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
          Créez votre vitrine en ligne gratuitement et vendez vos produits via WhatsApp.
          Idéal pour les commerçants, artisans et entrepreneurs africains.
        </p>
        <div className="flex justify-center space-x-4">
          <Link
            href="/register"
            className="bg-blue-600 text-white px-8 py-4 rounded-full text-lg font-semibold hover:bg-blue-700 transition shadow-lg"
          >
            Commencer gratuitement
          </Link>
          <Link
            href="#how-it-works"
            className="bg-white text-blue-600 px-8 py-4 rounded-full text-lg font-semibold hover:bg-gray-50 transition border-2 border-blue-600"
          >
            Comment ça marche
          </Link>
        </div>
      </section>

      {/* Features */}
      <section className="bg-white py-20">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">
            Pourquoi choisir Boutik Express ?
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center p-6">
              <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <FaRocket className="text-blue-600 text-2xl" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Rapide et Simple</h3>
              <p className="text-gray-600">
                Créez votre boutique en quelques clics, sans compétences techniques
              </p>
            </div>
            <div className="text-center p-6">
              <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <FaWhatsapp className="text-blue-600 text-2xl" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Vente via WhatsApp</h3>
              <p className="text-gray-600">
                Vos clients vous contactent directement sur WhatsApp pour commander
              </p>
            </div>
            <div className="text-center p-6">
              <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <FaMobileAlt className="text-blue-600 text-2xl" />
              </div>
              <h3 className="text-xl font-semibold mb-2">100% Mobile</h3>
              <p className="text-gray-600">
                Gérez votre boutique depuis votre téléphone, n'importe où
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section id="how-it-works" className="py-20">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">
            Comment ça marche ?
          </h2>
          <div className="max-w-3xl mx-auto space-y-8">
            <div className="flex items-start space-x-4">
              <div className="bg-blue-600 text-white w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 font-bold">
                1
              </div>
              <div>
                <h3 className="text-xl font-semibold mb-2">Créez votre compte</h3>
                <p className="text-gray-600">
                  Inscrivez-vous gratuitement en 30 secondes avec votre email
                </p>
              </div>
            </div>
            <div className="flex items-start space-x-4">
              <div className="bg-blue-600 text-white w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 font-bold">
                2
              </div>
              <div>
                <h3 className="text-xl font-semibold mb-2">Ajoutez vos produits</h3>
                <p className="text-gray-600">
                  Téléchargez des photos, ajoutez des prix et des descriptions
                </p>
              </div>
            </div>
            <div className="flex items-start space-x-4">
              <div className="bg-blue-600 text-white w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 font-bold">
                3
              </div>
              <div>
                <h3 className="text-xl font-semibold mb-2">Partagez votre lien</h3>
                <p className="text-gray-600">
                  Partagez le lien de votre boutique et commencez à vendre !
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="bg-white py-20">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">
            Ils nous font confiance
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="bg-gray-50 p-6 rounded-lg">
              <div className="text-4xl mb-2">💇‍♀️</div>
              <h4 className="font-semibold mb-2">Chez Aïcha</h4>
              <p className="text-sm text-gray-600">Perruques et soins capillaires</p>
            </div>
            <div className="bg-gray-50 p-6 rounded-lg">
              <div className="text-4xl mb-2">👗</div>
              <h4 className="font-semibold mb-2">Couture Bella</h4>
              <p className="text-sm text-gray-600">Vêtements sur mesure</p>
            </div>
            <div className="bg-gray-50 p-6 rounded-lg">
              <div className="text-4xl mb-2">📱</div>
              <h4 className="font-semibold mb-2">TechPhone</h4>
              <p className="text-sm text-gray-600">Accessoires et réparation</p>
            </div>
            <div className="bg-gray-50 p-6 rounded-lg">
              <div className="text-4xl mb-2">🍹</div>
              <h4 className="font-semibold mb-2">Snack Délice</h4>
              <p className="text-sm text-gray-600">Plats locaux et jus naturels</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-blue-600 py-20">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
            Prêt à lancer votre boutique ?
          </h2>
          <p className="text-xl text-blue-100 mb-8">
            Rejoignez des milliers de commerçants qui vendent en ligne
          </p>
          <Link
            href="/register"
            className="bg-white text-blue-600 px-8 py-4 rounded-full text-lg font-semibold hover:bg-gray-100 transition inline-block"
          >
            Commencer maintenant
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-400 py-8">
        <div className="container mx-auto px-4 text-center">
          <p>&copy; 2025 Boutik Express. Tous droits réservés.</p>
        </div>
      </footer>
    </div>
  );
}
