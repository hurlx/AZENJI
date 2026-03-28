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
  
  // Form State
  const [formData, setFormData] = useState({ 
    email: "", 
    password: "", 
    username: "" 
  });
  
  const [errorMsg, setErrorMsg] = useState("");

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
        
        // Success: Go to profile
        router.push("/profile");

      } else {
        // --- SIGN UP FLOW ---
        // 1. Create User
        const { data, error } = await supabase.auth.signUp({
          email: formData.email,
          password: formData.password,
          options: {
            // We pass metadata, but we also manually insert to be safe
            data: { username: formData.username || "Member" },
          },
        });

        if (error) throw error;

        // 2. Check if user was created successfully
        if (data?.user) {
            // 3. Create Profile Entry manually (to ensure it exists for the Profile page)
            // Note: This requires "Confirm Email" to be OFF in Supabase, 
            // OR the user to be logged in automatically.
            const { error: profileError } = await supabase
                .from("profiles")
                .insert({
                    id: data.user.id,
                    email: data.user.email,
                    username: formData.username || "Azuki Member",
                    avatar_url: "https://i.imgur.com/6C6yV1d.png" // Default placeholder
                });
            
            if (profileError) {
                console.error("Profile creation warning:", profileError.message);
                // We don't stop the redirect, but we log the issue.
            }

            // 4. Redirect
            router.push("/profile");
        }
      }
    } catch (err) {
      console.error("Auth Error:", err);
      setErrorMsg(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleGoogle = async () => {
    await supabase.auth.signInWithOAuth({
      provider: 'google',
      options: { redirectTo: `${location.origin}/auth/callback` }
    });
  };

  return (
    <div className="min-h-screen w-full flex bg-[#F4F3F1] font-mono text-black selection:bg-red-600 selection:text-white">
      
      {/* --- LEFT SIDE (Visual) --- */}
      <div className="hidden lg:block w-1/2 relative bg-black overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent to-black/60 z-10" />
        <img 
          src="https://images.unsplash.com/photo-1618336753974-aae8e04506aa?q=80&w=1000&auto=format&fit=crop" 
          alt="Hero" 
          className="object-cover w-full h-full opacity-80" 
        />
        <div className="absolute top-10 left-10 text-white z-20">
          <h1 className="text-4xl font-bold uppercase tracking-tighter">Come closer</h1>
          <p className="text-xs uppercase tracking-[0.2em] mt-2 opacity-70">
            Take the action
          </p>
        </div>
      </div>

      {/* --- RIGHT SIDE (Form) --- */}
      <div className="w-full lg:w-1/2 flex flex-col justify-center items-center p-6 md:p-12 relative">
        <div className="w-full max-w-md space-y-8">
          
          {/* Tabs */}
          <div className="flex gap-8 mb-12 border-b-2 border-gray-200">
            <button 
              onClick={() => setIsLogin(true)} 
              className={`pb-4 text-sm font-bold uppercase tracking-widest transition-all ${isLogin ? "border-b-2 border-red-600 text-black translate-y-[2px]" : "text-gray-400 hover:text-gray-600"}`}
            >
              Log In
            </button>
            <button 
              onClick={() => setIsLogin(false)} 
              className={`pb-4 text-sm font-bold uppercase tracking-widest transition-all ${!isLogin ? "border-b-2 border-red-600 text-black translate-y-[2px]" : "text-gray-400 hover:text-gray-600"}`}
            >
              Create Account
            </button>
          </div>

          {/* Header */}
          <div>
            <h2 className="text-3xl font-black uppercase tracking-tighter mb-2">
              {isLogin ? "Welcome Back" : "Join the Garden"}
            </h2>
            <p className="text-gray-500 text-xs uppercase tracking-widest font-bold">
              {isLogin ? "Enter your details below" : "Begin your journey today"}
            </p>
          </div>

          {/* Error Message Display */}
          {errorMsg && (
            <div className="bg-red-50 text-red-600 p-3 text-xs font-bold uppercase tracking-wide border border-red-100 flex items-center gap-2">
              <span>⚠️</span> {errorMsg}
            </div>
          )}

          {/* Form */}
          <form className="space-y-5" onSubmit={(e) => { e.preventDefault(); handleAuth(); }}>
            
            {/* Username (Signup Only) */}
            {!isLogin && (
              <div className="group">
                <label className="block text-[10px] uppercase font-bold tracking-widest text-gray-500 mb-2 group-focus-within:text-red-600 transition-colors">
                  Username
                </label>
                <input 
                  type="text" 
                  placeholder="IKZ" 
                  className="w-full bg-transparent border-b border-gray-300 py-3 text-sm focus:outline-none focus:border-red-600 transition-colors placeholder:text-gray-300"
                  value={formData.username}
                  onChange={(e) => setFormData({...formData, username: e.target.value})} 
                />
              </div>
            )}

            {/* Email */}
            <div className="group">
              <label className="block text-[10px] uppercase font-bold tracking-widest text-gray-500 mb-2 group-focus-within:text-red-600 transition-colors">
                Email Address
              </label>
              <input 
                type="email" 
                placeholder="bobu@gmail.com" 
                required 
                className="w-full bg-transparent border-b border-gray-300 py-3 text-sm focus:outline-none focus:border-red-600 transition-colors placeholder:text-gray-300"
                value={formData.email}
                onChange={(e) => setFormData({...formData, email: e.target.value})} 
              />
            </div>

            {/* Password */}
            <div className="group relative">
              <label className="block text-[10px] uppercase font-bold tracking-widest text-gray-500 mb-2 group-focus-within:text-red-600 transition-colors">
                Password
              </label>
              <input 
                type={showPassword ? "text" : "password"} 
                required 
                placeholder="••••••••" 
                className="w-full bg-transparent border-b border-gray-300 py-3 text-sm focus:outline-none focus:border-red-600 transition-colors placeholder:text-gray-300"
                value={formData.password}
                onChange={(e) => setFormData({...formData, password: e.target.value})} 
              />
              <button 
                type="button" 
                onClick={() => setShowPassword(!showPassword)} 
                className="absolute right-0 bottom-3 text-gray-400 hover:text-black transition-colors"
              >
                {showPassword ? <FiEyeOff /> : <FiEye />}
              </button>
            </div>

            {/* Forgot Password Link */}
            {isLogin && (
              <div className="flex justify-end">
                <button 
                  type="button" 
                  onClick={() => router.push('/forgot-password')} 
                  className="text-[10px] uppercase font-bold tracking-widest text-gray-400 hover:text-red-600 transition-colors"
                >
                  Forgot Password?
                </button>
              </div>
            )}

            {/* Submit Button */}
            <button 
              disabled={loading} 
              className="w-full bg-black text-white h-12 mt-6 flex items-center justify-between px-6 hover:bg-red-600 transition-colors duration-300 disabled:opacity-50 disabled:cursor-not-allowed group"
            >
              <span className="text-sm font-bold uppercase tracking-widest">
                {loading ? "Processing..." : (isLogin ? "Log In" : "Create Account")}
              </span>
              {loading ? (
                <FiLoader className="animate-spin" />
              ) : (
                <FiArrowRight className="transform group-hover:translate-x-1 transition-transform" />
              )}
            </button>
          </form>

          {/* Divider */}
          <div className="relative py-4">
             <div className="absolute inset-0 flex items-center">
               <div className="w-full border-t border-gray-200"></div>
             </div>
             <div className="relative flex justify-center">
               <span className="bg-[#F4F3F1] px-4 text-[10px] uppercase tracking-widest text-gray-400">
                 Or continue with
               </span>
             </div>
          </div>

          {/* Social Buttons */}
          <div className="grid grid-cols-1 gap-4">
            <button 
              type="button" 
              onClick={handleGoogle} 
              className="flex items-center justify-center h-12 border border-gray-200 hover:border-black transition-colors bg-white"
            >
              <FcGoogle size={20} />
            </button>
          </div>

          {/* Footer */}
          <p className="text-center text-[10px] text-gray-400 uppercase tracking-widest mt-8">
            By connecting, you agree to our <a href="#" className="underline hover:text-black">Terms</a> & <a href="#" className="underline hover:text-black">Privacy Policy</a>.
          </p>

        </div>
      </div>
    </div>
  );
};

export default AzukiAuth;