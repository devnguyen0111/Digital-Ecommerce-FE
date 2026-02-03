import { Link } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import { useTranslation } from "react-i18next";
import { logoutUser } from "../../store/slices/authSlice";
import { useNavigate } from "react-router-dom";

const Header = () => {
  const { t, i18n } = useTranslation();
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { isAuthenticated, user } = useSelector((state) => state.auth);

  const handleLogout = async () => {
    await dispatch(logoutUser());
    navigate("/login");
  };

  const changeLanguage = (lng) => {
    i18n.changeLanguage(lng);
  };

  return (
    <header className="bg-white shadow-md">
      <nav className="container mx-auto px-4 py-4">
        <div className="flex justify-between items-center">
          <Link to="/" className="text-2xl font-bold text-blue-600">
            DN-Ecommerce
          </Link>

          <div className="flex items-center space-x-6">
            <Link to="/" className="hover:text-blue-600">
              {t("nav.home")}
            </Link>
            <Link to="/products" className="hover:text-blue-600">
              {t("nav.products")}
            </Link>

            {isAuthenticated ? (
              <>
                <Link to="/orders" className="hover:text-blue-600">
                  {t("nav.orders")}
                </Link>
                <Link to="/wallet" className="hover:text-blue-600">
                  {t("nav.wallet")}
                </Link>
                <Link to="/support" className="hover:text-blue-600">
                  {t("nav.support")}
                </Link>
                <Link to="/profile" className="hover:text-blue-600">
                  {t("nav.profile")}
                </Link>
                {user?.role !== "user" && (
                  <Link to="/admin/dashboard" className="hover:text-blue-600">
                    {t("nav.dashboard")}
                  </Link>
                )}
                <button onClick={handleLogout} className="hover:text-blue-600">
                  {t("common.logout")}
                </button>
              </>
            ) : (
              <>
                <Link to="/login" className="hover:text-blue-600">
                  {t("common.login")}
                </Link>
                <Link
                  to="/register"
                  className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
                >
                  {t("common.register")}
                </Link>
              </>
            )}

            <div className="flex space-x-2">
              <button
                onClick={() => changeLanguage("en")}
                className={`px-2 py-1 rounded ${
                  i18n.language === "en"
                    ? "bg-blue-600 text-white"
                    : "bg-gray-200"
                }`}
              >
                EN
              </button>
              <button
                onClick={() => changeLanguage("vi")}
                className={`px-2 py-1 rounded ${
                  i18n.language === "vi"
                    ? "bg-blue-600 text-white"
                    : "bg-gray-200"
                }`}
              >
                VI
              </button>
            </div>
          </div>
        </div>
      </nav>
    </header>
  );
};

export default Header;
