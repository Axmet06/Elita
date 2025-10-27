import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { useUser } from "../context/UserContext";
import { supabase } from "../utils/supabaseClient";
import { notify } from "../utils/notify.jsx";
import OrderCard from "../components/OrderCard";

const Profile = () => {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const { user, updateProfile, updatePassword } = useUser();
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState("profile");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmNewPassword, setConfirmNewPassword] = useState("");

  useEffect(() => {
    if (!user) {
      navigate("/login");
      return;
    }

    setName(user.user_metadata?.name || "");
    setPhone(user.user_metadata?.phone || "");
    setAddress(user.user_metadata?.address || "");

    fetchUserOrders();
  }, [user, navigate]);

  const fetchUserOrders = async () => {
    if (!user) return;

    try {
      const { data, error } = await supabase
        .from('orders')
        .select('*')
        .eq('user_id', user.id)
        .order('created_at', { ascending: false });

      if (error) throw error;
      setOrders(data || []);
    } catch (error) {
      notify.error(t("errorFetchingOrders"));
    } finally {
      setLoading(false);
    }
  };

  const handleProfileUpdate = async (e) => {
    e.preventDefault();

    const updates = {};
    if (name) updates.name = name;
    if (phone) updates.phone = phone;
    if (address) updates.address = address;

    const result = await updateProfile(updates);

    if (result.success) {
      notify.success(t("profileUpdated"));
    } else {
      notify.error(result.error);
    }
  };

  const handleChangePassword = async (e) => {
    e.preventDefault();

    if (newPassword !== confirmNewPassword) {
      notify.error(t("passwordsDoNotMatch"));
      return;
    }

    if (newPassword.length < 6) {
      notify.error(t("passwordTooShort"));
      return;
    }

    const result = await updatePassword(newPassword);

    if (result.success) {
      notify.success(t("passwordUpdated"));
      setCurrentPassword("");
      setNewPassword("");
      setConfirmNewPassword("");
    } else {
      notify.error(result.error);
    }
  };

  if (!user) {
    return null;
  }

  return (
    <div className="max-w-6xl mx-auto fade-in">
      <h1 className="text-3xl font-bold text-gray-800 mb-8 font-heading text-center">
        {t("profileTitle")}
      </h1>

      <div className="card rounded-3xl overflow-hidden hover:shadow-xl transition-all duration-500">
        {/* Навигация */}
        <div className="border-b border-gray-200 bg-gray-50">
          <nav className="flex justify-center space-x-10 py-4">
            <button
              onClick={() => setActiveTab("profile")}
              className={`text-lg font-medium ${
                activeTab === "profile"
                  ? "text-primary-600 border-b-2 border-primary-600"
                  : "text-gray-500 hover:text-gray-700"
              }`}
            >
              {t("editProfile")}
            </button>
            <button
              onClick={() => setActiveTab("password")}
              className={`text-lg font-medium ${
                activeTab === "password"
                  ? "text-primary-600 border-b-2 border-primary-600"
                  : "text-gray-500 hover:text-gray-700"
              }`}
            >
              {t("changePassword")}
            </button>
            <button
              onClick={() => setActiveTab("orders")}
              className={`text-lg font-medium ${
                activeTab === "orders"
                  ? "text-primary-600 border-b-2 border-primary-600"
                  : "text-gray-500 hover:text-gray-700"
              }`}
            >
              {t("orderHistory")}
            </button>
          </nav>
        </div>

        <div className="p-8">
          {activeTab === "profile" ? (
            <div className="max-w-2xl mx-auto">
              <form
                onSubmit={handleProfileUpdate}
                className="space-y-6 bg-gray-50 p-6 rounded-2xl shadow-inner border border-gray-100"
              >
                <h2 className="text-2xl font-bold text-gray-800 font-heading border-b border-gray-200 pb-3">
                  {t("personalInfo")}
                </h2>

                <div>
                  <label className="form-label" htmlFor="name">
                    {t("name")}
                  </label>
                  <input
                    type="text"
                    id="name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="form-input"
                  />
                </div>

                <div>
                  <label className="form-label" htmlFor="email">
                    {t("email")}
                  </label>
                  <input
                    type="email"
                    id="email"
                    value={user.email}
                    disabled
                    className="form-input bg-gray-100 cursor-not-allowed"
                  />
                </div>

                <div>
                  <label className="form-label" htmlFor="phone">
                    {t("phone")}
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="form-input"
                  />
                </div>

                <div>
                  <label className="form-label" htmlFor="address">
                    {t("address")}
                  </label>
                  <textarea
                    id="address"
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    rows="4"
                    className="form-input"
                  ></textarea>
                </div>

                <div className="flex justify-end">
                  <button
                    type="submit"
                    className="btn-primary px-8 py-3 text-lg transform hover:scale-105 transition-transform"
                  >
                    {t("saveChanges")}
                  </button>
                </div>
              </form>
            </div>
          ) : activeTab === "password" ? (
            <div className="max-w-2xl mx-auto">
              <form
                onSubmit={handleChangePassword}
                className="space-y-6 bg-white p-6 rounded-2xl border border-gray-100 shadow-md"
              >
                <h2 className="text-2xl font-bold text-gray-800 font-heading border-b border-gray-200 pb-3">
                  {t("changePassword")}
                </h2>

                <div>
                  <label className="form-label" htmlFor="newPassword">
                    {t("newPassword")}
                  </label>
                  <input
                    type="password"
                    id="newPassword"
                    value={newPassword}
                    onChange={(e) => setNewPassword(e.target.value)}
                    className="form-input"
                  />
                </div>

                <div>
                  <label className="form-label" htmlFor="confirmNewPassword">
                    {t("confirmNewPassword")}
                  </label>
                  <input
                    type="password"
                    id="confirmNewPassword"
                    value={confirmNewPassword}
                    onChange={(e) => setConfirmNewPassword(e.target.value)}
                    className="form-input"
                  />
                </div>

                <div className="flex justify-end">
                  <button
                    type="submit"
                    className="btn-success px-8 py-3 text-lg transform hover:scale-105 transition-transform"
                  >
                    {t("changePassword")}
                  </button>
                </div>
              </form>
            </div>
          ) : (
            /* Вкладка заказов */
            <div className="relative">
              <h2 className="text-2xl font-bold text-gray-800 mb-6 font-heading text-center">
                {t("orderHistory")}
              </h2>

              {loading ? (
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary-500 mb-4"></div>
                  <p className="text-xl text-gray-600">{t("loading")}</p>
                </div>
              ) : orders.length > 0 ? (
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {orders.map((order) => (
                    <OrderCard
                      key={order.id}
                      order={order}
                      onReorder={() => navigate("/cart")}
                    />
                  ))}
                </div>
              ) : (
                <div className="text-center py-12">
                  <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <svg
                      className="w-8 h-8 text-gray-400"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="2"
                        d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"
                      />
                    </svg>
                  </div>
                  <p className="text-gray-600">{t("noOrders")}</p>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Profile;