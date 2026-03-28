"use client";
import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "../utils/supabase/client";
import { FiArrowRight, FiCheck } from "react-icons/fi";

const ForgotPassword = () => {
  const supabase = createClient();
  const router = useRouter();
  
  // State Machine: 0: Email, 1: Code, 2: NewPassword, 3: Success
  const [step, setStep] = useState(0); 
  const [loading, setLoading] = useState(false);
  const [email, setEmail] = useState("");
  const [code, setCode] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [msg, setMsg] = useState({ type: "", content: "" });

  // 1. Send Code
  const handleSendCode = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMsg({ type: "", content: "" });

    try {
      const { error } = await supabase.auth.resetPasswordForEmail(email);
      if (error) throw error;
      setStep(1); // Move to code input
    } catch (err) {
      setMsg({ type: "error", content: err.message });
    } finally {
      setLoading(false);
    }
  };

  // 2. Verify Code & Log In
  const handleVerifyCode = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const { error } = await supabase.auth.verifyOtp({
        email,
        token: code,
        type: 'recovery',
      });
      if (error) throw error;
      setStep(2); // Move to reset password
    } catch (err) {
      setMsg({ type: "error", content: err.message });
    } finally {
      setLoading(false);
    }
  };

  // 3. Set New Password
  const handleResetPassword = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const { error } = await supabase.auth.updateUser({ password: newPassword });
      if (error) throw error;
      setStep(3); // Success
    } catch (err) {
      setMsg({ type: "error", content: err.message });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col justify-center items-center bg-[#F4F3F1] font-mono text-black p-6">
      <div className="w-full max-w-md bg-white p-8 md:p-12 border border-gray-100 shadow-sm">
        
        {/* Header */}
        <div className="mb-8 text-center">
            <h2 className="text-2xl font-black uppercase tracking-tighter mb-2">Account Recovery</h2>
            <div className="flex justify-center gap-2 mb-4">
                {[0,1,2].map(i => (
                    <div key={i} className={`h-1 w-8 rounded-full ${step >= i ? 'bg-red-600' : 'bg-gray-200'}`} />
                ))}
            </div>
            {msg.content && (
                <div className={`text-[10px] uppercase font-bold p-2 ${msg.type === 'error' ? 'text-red-600 bg-red-50' : 'text-green-600 bg-green-50'}`}>
                    {msg.content}
                </div>
            )}
        </div>

        {/* STEP 0: Enter Email */}
        {step === 0 && (
          <form onSubmit={handleSendCode} className="space-y-6">
            <p className="text-xs text-gray-500 font-bold uppercase tracking-widest text-center">Enter your email to receive a code</p>
            <input type="email" placeholder="email@address.com" required value={email} onChange={(e) => setEmail(e.target.value)}
              className="w-full bg-transparent border-b border-gray-300 py-3 text-center text-sm focus:border-red-600 outline-none" />
            <button disabled={loading} className="w-full bg-black text-white h-12 flex items-center justify-center uppercase font-bold text-xs tracking-widest hover:bg-red-600 transition-colors">
              {loading ? "Sending..." : "Send Verification Code"}
            </button>
          </form>
        )}

        {/* STEP 1: Enter Code */}
        {step === 1 && (
          <form onSubmit={handleVerifyCode} className="space-y-6">
             <p className="text-xs text-gray-500 font-bold uppercase tracking-widest text-center">Enter the 6-digit code sent to {email}</p>
             <input type="text" placeholder="123456" required value={code} onChange={(e) => setCode(e.target.value)}
              className="w-full bg-transparent border-b border-gray-300 py-3 text-center text-xl tracking-[0.5em] font-bold focus:border-red-600 outline-none" />
             <button disabled={loading} className="w-full bg-black text-white h-12 flex items-center justify-center uppercase font-bold text-xs tracking-widest hover:bg-red-600 transition-colors">
               {loading ? "Verifying..." : "Verify Code"}
             </button>
             <button type="button" onClick={() => setStep(0)} className="w-full text-[10px] uppercase text-gray-400 hover:text-black mt-4">Change Email</button>
          </form>
        )}

        {/* STEP 2: New Password */}
        {step === 2 && (
          <form onSubmit={handleResetPassword} className="space-y-6">
            <p className="text-xs text-gray-500 font-bold uppercase tracking-widest text-center">Secure your account</p>
            <input type="password" placeholder="New Password" required value={newPassword} onChange={(e) => setNewPassword(e.target.value)}
              className="w-full bg-transparent border-b border-gray-300 py-3 text-center text-sm focus:border-red-600 outline-none" />
            <button disabled={loading} className="w-full bg-black text-white h-12 flex items-center justify-center uppercase font-bold text-xs tracking-widest hover:bg-red-600 transition-colors">
              {loading ? "Updating..." : "Update Password"}
            </button>
          </form>
        )}

        {/* STEP 3: Success */}
        {step === 3 && (
            <div className="text-center space-y-6">
                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto text-green-600">
                    <FiCheck size={32} />
                </div>
                <h3 className="font-bold uppercase tracking-widest">Password Updated</h3>
                <p className="text-xs text-gray-500">Your account is secure. A confirmation email has been sent.</p>
                <button onClick={() => router.push('/auth')} className="w-full bg-black text-white h-12 flex items-center justify-center uppercase font-bold text-xs tracking-widest hover:bg-red-600 transition-colors">
                    Back to Login
                </button>
            </div>
        )}
      </div>
    </div>
  );
};
export default ForgotPassword;