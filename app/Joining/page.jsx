"use client";
import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "../utils/supabase/client";
import { FcGoogle } from "react-icons/fc";
import { FiEye, FiEyeOff, FiArrowRight, FiLoader } from "react-icons/fi";

const AzukiAuth = () => {
  const router = useRouter();
  const supabase = createClient();
  
  const [isLogin, setIsLogin] = useState(true);
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  
  // Initialize state
  const [formData, setFormData] = useState({ 
    email: "", 
    password: "", 
    username: "" 
  });
  
  const [errorMsg, setErrorMsg] = useState("");

  // Function to switch tabs and clean up
  const toggleAuthMode = (mode) => {
    setIsLogin(mode);
    setErrorMsg(""); // Clear errors
    setFormData({ email: "", password: "", username: "" }); // Clear form
  };

  const handleAuth = async () => {
    setLoading(true);
    setErrorMsg("");

    try {
      if (isLogin) {
        // --- LOG IN FLOW ---
        const { error } = await supabase.auth.signInWithPassword({
          email: formData.email,
          password: formData.password,
        });
        if (error) throw error;
        router.push("/profile"); 
      } else {
        // --- SIGN UP FLOW ---
        const { data, error } = await supabase.auth.signUp({
          email: formData.email,
          password: formData.password,
          options: {
            // We pass the username here, and the SQL Trigger grabs it!
            data: { username: formData.username },
          },
        });
        
        if (error) throw error;
        
        // REMOVED: The manual insert block. 
        // The SQL Trigger does this for us now.

        router.push("/profile");
      }
    } catch (err) {
      console.error("Auth Error:", err);
      setErrorMsg(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleGoogle = async () => {
    const { error } = await supabase.auth.signInWithOAuth({
      provider: 'google',
      options: {
        // Appending ?next=/profile tells Supabase where to go after the callback
        redirectTo: `${location.origin}/auth/callback?next=/profile`,
        queryParams: {
          access_type: 'offline',
          prompt: 'consent',
        },
      }
    });
    if (error) console.log(error);
  };

  return (
    <div className="min-h-screen w-full flex bg-[#F4F3F1] font-mono text-black selection:bg-red-600 selection:text-white">
      
      {/* Left Side (Visual) */}
      <div className="hidden lg:block w-1/2 relative bg-black overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent to-black/60 z-10" />
        <img src="/background1.jpg" alt="Hero" className="object-cover w-full h-full opacity-80" />
        <div className="absolute top-10 left-10 text-white z-20">
          <h1 className="text-4xl font-bold uppercase tracking-tighter">Come closer</h1>
          <p className="text-xs uppercase tracking-[0.2em] mt-2 opacity-70">Take the action</p>
        </div>
      </div>

      {/* Right Side (Form) */}
      <div className="w-full lg:w-1/2 flex flex-col justify-center items-center p-6 md:p-12 relative">
        <div className="w-full max-w-md space-y-8">
          
          {/* Tabs - Now using the toggle function to clear data */}
          <div className="flex gap-8 mb-12 border-b-2 border-gray-200">
            <button 
                onClick={() => toggleAuthMode(true)} 
                className={`pb-4 text-sm font-bold uppercase tracking-widest transition-all ${isLogin ? "border-b-2 border-red-600 text-black translate-y-[2px]" : "text-gray-400"}`}
            >
                Log In
            </button>
            <button 
                onClick={() => toggleAuthMode(false)} 
                className={`pb-4 text-sm font-bold uppercase tracking-widest transition-all ${!isLogin ? "border-b-2 border-red-600 text-black translate-y-[2px]" : "text-gray-400"}`}
            >
                Create Account
            </button>
          </div>

          <div>
            <h2 className="text-3xl font-black uppercase tracking-tighter mb-2">
                {isLogin ? "Welcome Back" : "Join the Garden"}
            </h2>
            <p className="text-gray-500 text-xs uppercase tracking-widest font-bold">
                {isLogin ? "Enter your details below" : "Begin your journey today"}
            </p>
          </div>

          {errorMsg && (
            <div className="bg-red-50 text-red-600 p-3 text-xs font-bold uppercase tracking-wide border border-red-100 flex items-center gap-2">
                <span>⚠️</span> {errorMsg}
            </div>
          )}

          <form className="space-y-5" onSubmit={(e) => { e.preventDefault(); handleAuth(); }}>
            {!isLogin && (
              <div className="group">
                <label className="block text-[10px] uppercase font-bold tracking-widest text-gray-500 mb-2">Username</label>
                <input 
                    type="text" 
                    placeholder="IKZ" 
                    className="w-full bg-transparent border-b border-gray-300 py-3 text-sm focus:outline-none focus:border-red-600 transition-colors"
                    value={formData.username} // Bind value
                    onChange={(e) => setFormData({...formData, username: e.target.value})} 
                />
              </div>
            )}

            <div className="group">
              <label className="block text-[10px] uppercase font-bold tracking-widest text-gray-500 mb-2">Email Address</label>
              <input 
                type="email" 
                placeholder="bobu@gmail.com" 
                required 
                className="w-full bg-transparent border-b border-gray-300 py-3 text-sm focus:outline-none focus:border-red-600 transition-colors"
                value={formData.email} // Bind value
                onChange={(e) => setFormData({...formData, email: e.target.value})} 
              />
            </div>

            <div className="group relative">
              <label className="block text-[10px] uppercase font-bold tracking-widest text-gray-500 mb-2">Password</label>
              <input 
                type={showPassword ? "text" : "password"} 
                required 
                placeholder="••••••••" 
                className="w-full bg-transparent border-b border-gray-300 py-3 text-sm focus:outline-none focus:border-red-600 transition-colors"
                value={formData.password} // Bind value
                onChange={(e) => setFormData({...formData, password: e.target.value})} 
              />
              <button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute right-0 bottom-3 text-gray-400 hover:text-black">
                {showPassword ? <FiEyeOff /> : <FiEye />}
              </button>
            </div>

            {isLogin && (
              <div className="flex justify-end">
                <button type="button" onClick={() => router.push('/forgot-password')} className="text-[10px] uppercase font-bold tracking-widest text-gray-400 hover:text-red-600 transition-colors">
                  Forgot Password?
                </button>
              </div>
            )}

            <button disabled={loading} className="w-full bg-black text-white h-12 mt-6 flex items-center justify-between px-6 hover:bg-red-600 transition-colors duration-300 disabled:opacity-50">
              <span className="text-sm font-bold uppercase tracking-widest">{loading ? "Processing..." : (isLogin ? "Log In" : "Create Account")}</span>
              {loading ? <FiLoader className="animate-spin" /> : <FiArrowRight />}
            </button>
          </form>

          <div className="relative py-4">
             <div className="absolute inset-0 flex items-center"><div className="w-full border-t border-gray-200"></div></div>
             <div className="relative flex justify-center"><span className="bg-[#F4F3F1] px-4 text-[10px] uppercase tracking-widest text-gray-400">Or continue with</span></div>
          </div>

          <div className="grid grid-cols-1 gap-4">
            <button type="button" onClick={handleGoogle} className="flex items-center justify-center h-12 border border-gray-200 hover:border-black transition-colors bg-white">
              <FcGoogle size={20} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AzukiAuth;