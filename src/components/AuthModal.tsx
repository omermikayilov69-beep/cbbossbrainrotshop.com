import React, { useState } from 'react';
import { useShop } from '../context/ShopContext';
import { Shield, Lock, Mail, User as UserIcon, CheckCircle, AlertCircle, Sparkles, LogIn } from 'lucide-react';

export const AuthModal: React.FC = () => {
  const { openAuthModal, setOpenAuthModal, login, user } = useShop();
  const [authMode, setAuthMode] = useState<'google' | 'admin'>('google');
  
  // Google sign in states
  const [googleEmail, setGoogleEmail] = useState('');
  const [googleName, setGoogleName] = useState('');
  const [robloxUsername, setRobloxUsername] = useState('');

  // Admin login states
  const [adminEmail, setAdminEmail] = useState('omermikayilov69@gmail.com');
  const [adminPassword, setAdminPassword] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  if (!openAuthModal) return null;

  const handleGoogleLogin = async (presetEmail?: string, presetName?: string) => {
    setErrorMsg('');
    setIsLoading(true);

    const emailToUse = presetEmail || googleEmail;
    const nameToUse = presetName || googleName;

    if (!emailToUse) {
      setErrorMsg('Lütfen bir e-posta adresi girin.');
      setIsLoading(false);
      return;
    }

    // If user enters admin email through google login, require admin password
    if (emailToUse.trim().toLowerCase() === 'omermikayilov69@gmail.com') {
      setAuthMode('admin');
      setAdminEmail('omermikayilov69@gmail.com');
      setErrorMsg('Yönetici e-postası tespit edildi. Lütfen yönetici şifrenizi giriniz.');
      setIsLoading(false);
      return;
    }

    const res = await login({
      email: emailToUse,
      name: nameToUse || emailToUse.split('@')[0],
      avatarUrl: `https://api.dicebear.com/7.x/bottts/svg?seed=${encodeURIComponent(emailToUse)}`,
      robloxUsername: robloxUsername.trim()
    });

    setIsLoading(false);
    if (res.success) {
      setOpenAuthModal(false);
    } else {
      setErrorMsg(res.error || 'Giriş yapılamadı.');
    }
  };

  const handleAdminLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');
    setIsLoading(true);

    const res = await login({
      email: adminEmail,
      password: adminPassword,
      name: 'CBBOSS Yönetici (Ömer)',
      avatarUrl: '/src/assets/images/sneaker_shark_1787148091432.jpg'
    });

    setIsLoading(false);
    if (res.success) {
      setOpenAuthModal(false);
      setAdminPassword('');
    } else {
      setErrorMsg(res.error || 'Hatalı şifre veya e-posta! Yönetici yetkisi verilmedi.');
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md overflow-y-auto">
      <div className="relative w-full max-w-md bg-gradient-to-b from-[#0f1733] via-[#0a0f24] to-[#060917] border-2 border-cyan-500/40 rounded-3xl p-6 sm:p-8 shadow-2xl shadow-cyan-950/50 text-white animate-in zoom-in-95 duration-200">
        
        {/* Close Button */}
        <button
          onClick={() => setOpenAuthModal(false)}
          className="absolute top-4 right-4 text-slate-400 hover:text-white p-2 rounded-full hover:bg-slate-800 transition-colors"
        >
          ✕
        </button>

        {/* Header */}
        <div className="text-center space-y-2 mb-6">
          <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-cyan-500/20 border border-cyan-500/50 text-cyan-400 shadow-lg shadow-cyan-500/30">
            {authMode === 'admin' ? <Shield className="w-8 h-8 text-rose-400" /> : <LogIn className="w-8 h-8 text-cyan-400" />}
          </div>
          <h2 className="text-2xl font-black text-white">
            {authMode === 'admin' ? 'YÖNETİCİ GİRİŞİ' : 'HESAP GİRİŞİ'}
          </h2>
          <p className="text-xs text-slate-400">
            {authMode === 'admin' ? 'omermikayilov69@gmail.com ile yetkili giriş' : 'Google hesabınızla hızlıca giriş yapın'}
          </p>
        </div>

        {/* Tab Switcher */}
        <div className="flex p-1 bg-slate-950/80 rounded-xl border border-slate-800 mb-6">
          <button
            onClick={() => { setAuthMode('google'); setErrorMsg(''); }}
            className={`flex-1 py-2 rounded-lg text-xs font-bold transition-all ${
              authMode === 'google'
                ? 'bg-gradient-to-r from-cyan-500 to-blue-600 text-white shadow-md'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            Google ile Giriş
          </button>
          <button
            onClick={() => { setAuthMode('admin'); setErrorMsg(''); }}
            className={`flex-1 py-2 rounded-lg text-xs font-bold transition-all ${
              authMode === 'admin'
                ? 'bg-gradient-to-r from-rose-600 to-red-600 text-white shadow-md'
                : 'text-slate-400 hover:text-rose-400'
            }`}
          >
            👑 Admin Girişi
          </button>
        </div>

        {errorMsg && (
          <div className="mb-4 p-3 bg-red-950/80 border border-red-500/60 rounded-xl text-red-300 text-xs flex items-center gap-2">
            <AlertCircle className="w-4 h-4 shrink-0 text-red-400" />
            <span>{errorMsg}</span>
          </div>
        )}

        {authMode === 'google' ? (
          <div className="space-y-4">
            {/* Quick Google One-Tap Preset Buttons */}
            <div className="space-y-2">
              <button
                onClick={() => handleGoogleLogin('oyuncu.roblox@gmail.com', 'Roblox Oyuncusu')}
                className="w-full flex items-center justify-center gap-3 py-3 px-4 rounded-xl bg-white hover:bg-slate-100 text-slate-900 font-bold text-xs transition-all shadow-md active:scale-95"
              >
                <svg className="w-4 h-4" viewBox="0 0 24 24">
                  <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                  <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                  <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z"/>
                  <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"/>
                </svg>
                <span>Google ile Hızlı Giriş Yap</span>
              </button>
            </div>

            <div className="relative flex py-2 items-center">
              <div className="flex-grow border-t border-slate-800"></div>
              <span className="flex-shrink mx-3 text-[11px] text-slate-500 font-semibold uppercase">veya Özel Hesap</span>
              <div className="flex-grow border-t border-slate-800"></div>
            </div>

            {/* Custom Google Email Input */}
            <div className="space-y-3 text-left">
              <div>
                <label className="block text-[11px] font-bold text-slate-300 mb-1">
                  Google E-Postanız:
                </label>
                <div className="relative">
                  <Mail className="w-4 h-4 text-slate-500 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="email"
                    value={googleEmail}
                    onChange={(e) => setGoogleEmail(e.target.value)}
                    placeholder="ornek@gmail.com"
                    className="w-full pl-9 pr-4 py-2.5 bg-slate-950 border border-slate-700 rounded-xl text-xs text-white placeholder-slate-500 focus:outline-none focus:border-cyan-500"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[11px] font-bold text-slate-300 mb-1">
                  İsminiz:
                </label>
                <div className="relative">
                  <UserIcon className="w-4 h-4 text-slate-500 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={googleName}
                    onChange={(e) => setGoogleName(e.target.value)}
                    placeholder="Ad Soyad"
                    className="w-full pl-9 pr-4 py-2.5 bg-slate-950 border border-slate-700 rounded-xl text-xs text-white placeholder-slate-500 focus:outline-none focus:border-cyan-500"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[11px] font-bold text-slate-300 mb-1">
                  Roblox Kullanıcı Adınız (Opsiyonel):
                </label>
                <input
                  type="text"
                  value={robloxUsername}
                  onChange={(e) => setRobloxUsername(e.target.value)}
                  placeholder="RobloxNick_123"
                  className="w-full px-4 py-2.5 bg-slate-950 border border-slate-700 rounded-xl text-xs text-white placeholder-slate-500 focus:outline-none focus:border-cyan-500"
                />
              </div>

              <button
                onClick={() => handleGoogleLogin()}
                disabled={isLoading || !googleEmail}
                className="w-full py-3 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 text-white font-bold text-xs shadow-lg shadow-cyan-950/50 hover:scale-[1.01] active:scale-95 disabled:opacity-50 transition-all mt-2"
              >
                {isLoading ? 'Giriş Yapılıyor...' : 'Giriş Yap'}
              </button>
            </div>
          </div>
        ) : (
          /* Admin Form */
          <form onSubmit={handleAdminLogin} className="space-y-4 text-left">
            <div className="p-3 bg-rose-950/40 border border-rose-500/30 rounded-xl text-xs text-rose-200">
              <span className="font-bold block text-rose-300">Yönetici Doğrulaması:</span>
              İlan eklemek, düzenlemek, silmek ve siparişleri yönetmek için yönetici şifresi gereklidir.
            </div>

            <div>
              <label className="block text-[11px] font-bold text-slate-300 mb-1">
                Yönetici E-Postası:
              </label>
              <div className="relative">
                <Mail className="w-4 h-4 text-rose-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="email"
                  value={adminEmail}
                  onChange={(e) => setAdminEmail(e.target.value)}
                  className="w-full pl-9 pr-4 py-2.5 bg-slate-950 border border-rose-500/40 rounded-xl text-xs text-white focus:outline-none focus:border-rose-500"
                  required
                />
              </div>
            </div>

            <div>
              <label className="block text-[11px] font-bold text-slate-300 mb-1">
                Yönetici Şifresi:
              </label>
              <div className="relative">
                <Lock className="w-4 h-4 text-rose-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="password"
                  value={adminPassword}
                  onChange={(e) => setAdminPassword(e.target.value)}
                  placeholder="Yönetici şifrenizi girin..."
                  className="w-full pl-9 pr-4 py-2.5 bg-slate-950 border border-rose-500/40 rounded-xl text-xs text-white placeholder-slate-500 focus:outline-none focus:border-rose-500 font-mono"
                  required
                />
              </div>
            </div>

            <button
              id="btn-admin-login-submit"
              type="submit"
              disabled={isLoading || !adminPassword}
              className="w-full py-3.5 rounded-xl bg-gradient-to-r from-rose-600 via-red-600 to-rose-700 text-white font-black text-xs shadow-xl shadow-rose-950/60 hover:scale-[1.01] active:scale-95 disabled:opacity-50 transition-all"
            >
              {isLoading ? 'Doğrulanıyor...' : '👑 Yönetici Olarak Giriş Yap'}
            </button>
          </form>
        )}

      </div>
    </div>
  );
};
