"use client";
import React, { useEffect, useState } from "react";
import Image from "next/image";
import { createClient } from "../utils/supabase/client";
import { useRouter } from "next/navigation";
import { LogOut, Package, Heart, AlertTriangle } from "lucide-react";

export default function ProfilePage() {
  const supabase = createClient();
  const router = useRouter();
  
  const [profile, setProfile] = useState(null);
  const [orders, setOrders] = useState([]);
  const [savedItems, setSavedItems] = useState([]);
  const [activeTab, setActiveTab] = useState("saved"); // 'saved' | 'orders'
  const [loading, setLoading] = useState(true);
  
  // State for Logout Confirmation Modal
  const [showLogoutConfirm, setShowLogoutConfirm] = useState(false);

  useEffect(() => {
    const fetchData = async () => {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) {
        router.push("/auth");
        return;
      }

      // 1. Fetch Profile
      const { data: profileData } = await supabase
        .from('profiles')
        .select('*')
        .eq('id', user.id)
        .single();
      
      setProfile(profileData);

      // 2. Fetch Orders
      const { data: orderData } = await supabase
        .from('orders')
        .select('*')
        .eq('user_id', user.id);
      
      setOrders(orderData || []);

      // 3. Fetch Saved Products
      const { data: savedData } = await supabase
        .from('saved_products')
        .select('*')
        .eq('user_id', user.id);
      
      setSavedItems(savedData || []);
      
      setLoading(false);
    };
    fetchData();
  }, [router, supabase]);

  // Trigger the confirmation modal
  const handleLogoutClick = () => {
    setShowLogoutConfirm(true);
  };

  // Actually perform the logout
  const confirmLogout = async () => {
    await supabase.auth.signOut();
    router.push("/"); // Redirect to Home
  };

  // Helper to generate an image from email if avatar_url is missing
  const getProfileImage = () => {
    if (profile?.avatar_url) return profile.avatar_url;
    // Generates a clean initial avatar based on the email string
    return `/icons/10.jpg`;
  };

  if (loading) return (
    <div className="min-h-screen bg-[#F4F3F1] flex items-center justify-center uppercase font-bold tracking-widest text-xs">
      Loading Profile...
    </div>
  );

  return (
    <div className="min-h-screen bg-[#F4F3F1] text-black font-mono">
      
      {/* Header / Top Bar 
         - Added pt-28 (padding top) to push it down from the fixed Navbar 
         - Removed blur and sticky positioning for a cleaner look
      */}
      <div className="pt-28 px-6 md:px-12 mb-8 flex justify-between items-end border-b border-black/10 pb-6 mx-auto max-w-[1400px]">
         <div>
            <h1 className="text-3xl font-black uppercase tracking-tighter">My Account</h1>
            <p className="text-[10px] uppercase tracking-widest text-gray-400 mt-1">Welcome back</p>
         </div>
         
         <button 
           onClick={handleLogoutClick} 
           className="flex items-center gap-2 text-[10px] uppercase font-bold tracking-widest hover:text-red-600 transition-colors border border-transparent hover:border-red-600 px-4 py-2"
         >
            <LogOut size={14} /> Log Out
         </button>
      </div>

      <div className="max-w-[1400px] mx-auto px-6 md:px-12 pb-20 flex flex-col md:flex-row gap-12">
        
        {/* SIDEBAR: Profile Card */}
        <div className="w-full md:w-1/3 lg:w-1/4 space-y-8">
            <div className="bg-white p-6 border border-gray-200 flex flex-col items-center text-center shadow-sm">
                
                {/* Profile Image */}
                <div className="w-32 h-32 rounded-full overflow-hidden mb-4 border-2 border-gray-100 relative group">
                    <img 
                      src={getProfileImage()} 
                      alt="Avatar" 
                      className="w-full h-full object-cover" 
                    />
                </div>

                {/* Name & Email */}
                <h2 className="text-lg font-bold uppercase tracking-tight">
                  {profile?.username || "Azenji Member"}
                </h2>
                <p className="text-[10px] text-gray-400 uppercase tracking-widest mt-1">
                  {profile?.email}
                </p>

                <div className="w-full h-px bg-gray-100 my-6"></div>
                
                {/* Navigation Tabs */}
                <div className="flex flex-col w-full gap-2">
                    <button 
                      onClick={() => setActiveTab('saved')} 
                      className={`flex items-center gap-3 px-4 py-3 text-xs font-bold uppercase tracking-widest transition-all ${activeTab === 'saved' ? 'bg-black text-white' : 'hover:bg-gray-100'}`}
                    >
                        <Heart size={14} /> Saved Items
                    </button>
                    <button 
                      onClick={() => setActiveTab('orders')} 
                      className={`flex items-center gap-3 px-4 py-3 text-xs font-bold uppercase tracking-widest transition-all ${activeTab === 'orders' ? 'bg-black text-white' : 'hover:bg-gray-100'}`}
                    >
                        <Package size={14} /> Order History
                    </button>
                </div>
            </div>
        </div>

        {/* CONTENT AREA */}
        <div className="w-full md:w-2/3 lg:w-3/4">
            
            {/* SAVED PRODUCTS TAB */}
            {activeTab === 'saved' && (
                <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
                    <h3 className="text-xl font-bold uppercase tracking-widest mb-6 border-l-4 border-black pl-4">Saved Collection</h3>
                    {savedItems.length === 0 ? (
                        <div className="border border-dashed border-gray-300 p-12 text-center text-gray-400 uppercase text-xs font-bold tracking-widest bg-white/50">
                          No saved items yet.
                        </div>
                    ) : (
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                            {savedItems.map((item) => (
                                <div key={item.id} className="bg-white p-4 group cursor-pointer hover:shadow-xl transition-all duration-300 border border-transparent hover:border-black/5">
                                    <div className="aspect-square bg-gray-100 relative overflow-hidden mb-4">
                                        <Image 
                                          src={item.product_image || "https://images.unsplash.com/photo-1620799140408-ed5341cd2431?q=80&w=600&auto=format&fit=crop"} 
                                          fill 
                                          className="object-cover group-hover:scale-105 transition-transform duration-500" 
                                          alt={item.product_name} 
                                        />
                                        <div className="absolute top-2 left-2 bg-white px-2 py-1 text-[8px] font-bold uppercase tracking-widest">
                                          {item.status || "Available"}
                                        </div>
                                    </div>
                                    <h4 className="font-bold uppercase text-xs tracking-wider truncate">{item.product_name}</h4>
                                    <p className="text-xs text-gray-500 mt-1">{item.product_price}</p>
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            )}

            {/* ORDERS TAB */}
            {activeTab === 'orders' && (
                <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
                      <h3 className="text-xl font-bold uppercase tracking-widest mb-6 border-l-4 border-black pl-4">Order History</h3>
                      {orders.length === 0 ? (
                        <div className="border border-dashed border-gray-300 p-12 text-center text-gray-400 uppercase text-xs font-bold tracking-widest bg-white/50">
                          No orders found.
                        </div>
                      ) : (
                        <div className="space-y-4">
                            {orders.map((order) => (
                                <div key={order.id} className="bg-white p-6 border border-gray-100 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 hover:border-black/20 transition-colors">
                                    <div className="flex items-center gap-4">
                                        <div className="w-16 h-16 bg-gray-100 relative">
                                            <Image 
                                              src={order.item_image || "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?q=80&w=200&auto=format&fit=crop"} 
                                              fill 
                                              className="object-cover" 
                                              alt="Order Item" 
                                            />
                                        </div>
                                        <div>
                                            <h4 className="font-bold uppercase text-xs tracking-widest">Order #{order.order_number || order.id.slice(0,8)}</h4>
                                            <p className="text-[10px] text-gray-400 uppercase tracking-widest mt-1">{new Date(order.created_at).toLocaleDateString()}</p>
                                            <p className="text-xs font-bold mt-1">{order.item_name}</p>
                                        </div>
                                    </div>
                                    <div className="text-right flex flex-col items-end">
                                        <span className="text-sm font-bold">{order.total_price}</span>
                                        <span className={`text-[10px] font-bold uppercase tracking-widest px-2 py-1 mt-2 ${order.status === 'Shipped' ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-500'}`}>
                                            {order.status || "Processing"}
                                        </span>
                                    </div>
                                </div>
                            ))}
                        </div>
                      )}
                </div>
            )}

        </div>
      </div>

      {/* LOGOUT CONFIRMATION MODAL */}
      {showLogoutConfirm && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/40 backdrop-blur-sm p-4 animate-in fade-in duration-200">
           <div className="bg-white p-8 max-w-sm w-full shadow-2xl border-t-4 border-red-600">
              <div className="flex flex-col items-center text-center gap-4">
                 <div className="w-12 h-12 bg-red-50 text-red-600 rounded-full flex items-center justify-center mb-2">
                    <AlertTriangle size={24} />
                 </div>
                 <h3 className="text-lg font-black uppercase tracking-tighter">Sign Out?</h3>
                 <p className="text-xs text-gray-500 font-bold uppercase tracking-widest">
                    Are you sure you want to leave your account?
                 </p>
                 
                 <div className="flex w-full gap-3 mt-4">
                    <button 
                      onClick={() => setShowLogoutConfirm(false)}
                      className="flex-1 py-3 text-xs font-bold uppercase tracking-widest border border-gray-200 hover:bg-gray-50 transition-colors"
                    >
                       Cancel
                    </button>
                    <button 
                      onClick={confirmLogout}
                      className="flex-1 py-3 text-xs font-bold uppercase tracking-widest bg-black text-white hover:bg-red-600 transition-colors"
                    >
                       Confirm
                    </button>
                 </div>
              </div>
           </div>
        </div>
      )}

    </div>
  );
}