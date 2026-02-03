import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";

const AdminSidebar = () => {
  const { t } = useTranslation();

  return (
    <aside className="w-64 bg-gray-800 text-white">
      <div className="p-4">
        <h2 className="text-2xl font-bold">Admin Panel</h2>
      </div>
      <nav className="mt-8">
        <Link
          to="/admin/dashboard"
          className="block py-3 px-4 hover:bg-gray-700"
        >
          {t("nav.dashboard")}
        </Link>
        <Link
          to="/admin/products"
          className="block py-3 px-4 hover:bg-gray-700"
        >
          {t("nav.manageProducts")}
        </Link>
        <Link to="/admin/orders" className="block py-3 px-4 hover:bg-gray-700">
          {t("nav.manageOrders")}
        </Link>
        <Link to="/admin/users" className="block py-3 px-4 hover:bg-gray-700">
          {t("nav.manageUsers")}
        </Link>
        <Link to="/admin/coupons" className="block py-3 px-4 hover:bg-gray-700">
          {t("nav.manageCoupons")}
        </Link>
        <Link to="/admin/tickets" className="block py-3 px-4 hover:bg-gray-700">
          {t("nav.manageTickets")}
        </Link>
        <Link to="/" className="block py-3 px-4 hover:bg-gray-700 mt-8">
          Back to Client
        </Link>
      </nav>
    </aside>
  );
};

export default AdminSidebar;
