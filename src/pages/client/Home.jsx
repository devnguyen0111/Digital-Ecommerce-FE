import { useTranslation } from "react-i18next";
import { Link } from "react-router-dom";

const Home = () => {
  const { t } = useTranslation();

  return (
    <div className="space-y-12">
      {/* Hero Section */}
      <section className="text-center py-20 bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-lg">
        <h1 className="text-5xl font-bold mb-4">{t("common.welcome")}</h1>
        <p className="text-xl mb-8">
          Digital E-Commerce Platform - Your One-Stop Shop
        </p>
        <Link
          to="/products"
          className="bg-white text-blue-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition"
        >
          {t("nav.products")}
        </Link>
      </section>

      {/* Features Section */}
      <section className="grid md:grid-cols-3 gap-8">
        <div className="text-center p-6 border rounded-lg">
          <div className="text-4xl mb-4">🛍️</div>
          <h3 className="text-xl font-semibold mb-2">Wide Selection</h3>
          <p className="text-gray-600">
            Browse thousands of products from various categories
          </p>
        </div>
        <div className="text-center p-6 border rounded-lg">
          <div className="text-4xl mb-4">💳</div>
          <h3 className="text-xl font-semibold mb-2">Secure Payment</h3>
          <p className="text-gray-600">
            Multiple payment options including wallet and PayOS
          </p>
        </div>
        <div className="text-center p-6 border rounded-lg">
          <div className="text-4xl mb-4">🎧</div>
          <h3 className="text-xl font-semibold mb-2">24/7 Support</h3>
          <p className="text-gray-600">
            Get help anytime through our ticketing system
          </p>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-gray-100 p-12 rounded-lg text-center">
        <h2 className="text-3xl font-bold mb-4">Start Shopping Today!</h2>
        <p className="text-gray-600 mb-8">
          Create an account and enjoy exclusive benefits
        </p>
        <div className="space-x-4">
          <Link
            to="/register"
            className="bg-blue-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-blue-700 transition inline-block"
          >
            {t("common.register")}
          </Link>
          <Link
            to="/products"
            className="bg-white text-blue-600 px-8 py-3 rounded-lg font-semibold border-2 border-blue-600 hover:bg-blue-50 transition inline-block"
          >
            Browse Products
          </Link>
        </div>
      </section>
    </div>
  );
};

export default Home;
