import { ArrowRight, Eye, EyeOff, Lock, Mail } from 'lucide-react';
import { type FormEvent, useState } from 'react';
import type { UserRole } from '../types';

interface AuthViewProps {
  onLogin: (email: string, password: string, remember: boolean) => string | null;
  onRegister: (params: {
    name: string;
    role: UserRole;
    email: string;
    password: string;
    confirmPassword: string;
  }) => string | null;
  onShowToast: (msg: string) => void;
}

export function AuthView({ onLogin, onRegister, onShowToast }: AuthViewProps) {
  const [mode, setMode] = useState<'login' | 'register'>('login');

  // Login state
  const [loginEmail, setLoginEmail] = useState('');
  const [loginPassword, setLoginPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [remember, setRemember] = useState(true);
  const [loginError, setLoginError] = useState<string | null>(null);

  // Register state
  const [regName, setRegName] = useState('');
  const [regRole, setRegRole] = useState<UserRole>('นักเรียน');
  const [regEmail, setRegEmail] = useState('');
  const [regPassword, setRegPassword] = useState('');
  const [regConfirm, setRegConfirm] = useState('');
  const [regError, setRegError] = useState<string | null>(null);

  const handleLoginSubmit = (e: FormEvent) => {
    e.preventDefault();
    const err = onLogin(loginEmail, loginPassword, remember);
    setLoginError(err);
  };

  const handleRegisterSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!regName.trim() || !regEmail.trim()) {
      setRegError('กรุณากรอกชื่อและอีเมลให้ถูกต้อง');
      return;
    }
    const err = onRegister({
      name: regName,
      role: regRole,
      email: regEmail,
      password: regPassword,
      confirmPassword: regConfirm,
    });
    setRegError(err);
  };

  const handleQuickLogin = (email: string, pass: string) => {
    setMode('login');
    setLoginEmail(email);
    setLoginPassword(pass);
    const err = onLogin(email, pass, true);
    setLoginError(err);
  };

  return (
    <section className="py-4">
      <div className="mx-auto grid max-w-4xl grid-cols-1 overflow-hidden rounded-2xl border border-slate-200 bg-white md:grid-cols-5">
        {/* Left Info & Demo Quick Login Panel */}
        <div className="flex flex-col justify-between bg-slate-900 p-8 text-white md:col-span-2">
          <div className="space-y-4">
            <p className="text-xs font-semibold uppercase tracking-wider text-sky-300">
              PHICHAI INNO-LAB ID
            </p>
            <h2 className="font-display text-2xl font-bold leading-snug">
              เข้าสู่ระบบเพื่อร่วมสร้างนวัตกรรม
            </h2>
            <p className="text-sm leading-relaxed text-slate-300">
              เข้าสู่ระบบด้วยอีเมลของคุณเพื่อรับโจทย์ปัญหาชุมชน บันทึกการเรียนรู้ และส่งผลงานเข้าหอแสดง
            </p>
          </div>

          <div className="mt-8 space-y-3 border-t border-white/15 pt-6">
            <p className="text-xs font-medium text-slate-300">
              ทดลองเข้าสู่ระบบด่วน (Demo):
            </p>
            <button
              type="button"
              onClick={() => handleQuickLogin('student@phichai.ac.th', '123456')}
              className="flex w-full items-center justify-between rounded-xl bg-white/10 p-3 text-left text-xs transition-colors hover:bg-white/20"
            >
              <div>
                <div className="font-semibold text-white">บัญชีนักเรียน (น้องนนท์ ม.2)</div>
                <div className="text-slate-300">student@phichai.ac.th</div>
              </div>
              <ArrowRight className="h-4 w-4 text-slate-300" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => handleQuickLogin('teacher@phichai.ac.th', '123456')}
              className="flex w-full items-center justify-between rounded-xl bg-white/10 p-3 text-left text-xs transition-colors hover:bg-white/20"
            >
              <div>
                <div className="font-semibold text-white">บัญชีคุณครู (ครูพิชัย)</div>
                <div className="text-slate-300">teacher@phichai.ac.th</div>
              </div>
              <ArrowRight className="h-4 w-4 text-slate-300" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Right Form Panel */}
        <div className="p-8 sm:p-10 md:col-span-3">
          <div className="mb-6 flex rounded-xl bg-slate-100 p-1">
            <button
              type="button"
              onClick={() => {
                setMode('login');
                setLoginError(null);
              }}
              className={`flex-1 rounded-lg py-2 text-sm font-semibold transition-colors ${
                mode === 'login'
                  ? 'bg-white text-blue-700 shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              เข้าสู่ระบบ (Log in)
            </button>
            <button
              type="button"
              onClick={() => {
                setMode('register');
                setRegError(null);
              }}
              className={`flex-1 rounded-lg py-2 text-sm font-semibold transition-colors ${
                mode === 'register'
                  ? 'bg-white text-blue-700 shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              สมัครสมาชิก
            </button>
          </div>

          {mode === 'login' ? (
            <form onSubmit={handleLoginSubmit} className="space-y-4">
              <div>
                <label htmlFor="login-email" className="mb-1.5 block text-sm font-medium text-slate-800">
                  อีเมล (E-mail)
                </label>
                <div className="relative">
                  <Mail
                    className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
                    aria-hidden="true"
                  />
                  <input
                    id="login-email"
                    type="email"
                    required
                    value={loginEmail}
                    onChange={(e) => setLoginEmail(e.target.value)}
                    placeholder="name@phichai.ac.th"
                    className="w-full rounded-xl border border-slate-200 py-2.5 pl-10 pr-4 text-sm text-slate-900 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600/20"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="login-password" className="mb-1.5 block text-sm font-medium text-slate-800">
                  รหัสผ่าน (Password)
                </label>
                <div className="relative">
                  <Lock
                    className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
                    aria-hidden="true"
                  />
                  <input
                    id="login-password"
                    type={showPassword ? 'text' : 'password'}
                    required
                    value={loginPassword}
                    onChange={(e) => setLoginPassword(e.target.value)}
                    placeholder="กรอกรหัสผ่าน"
                    className="w-full rounded-xl border border-slate-200 py-2.5 pl-10 pr-12 text-sm text-slate-900 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600/20"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((prev) => !prev)}
                    aria-label={showPassword ? 'ซ่อนรหัสผ่าน' : 'แสดงรหัสผ่าน'}
                    className="absolute right-3 top-1/2 -translate-y-1/2 p-1 text-slate-400 hover:text-slate-600"
                  >
                    {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                  </button>
                </div>
              </div>

              <div className="flex items-center justify-between text-xs">
                <label className="flex cursor-pointer items-center gap-2 text-slate-600">
                  <input
                    type="checkbox"
                    checked={remember}
                    onChange={(e) => setRemember(e.target.checked)}
                    className="rounded border-slate-300 text-blue-700 focus:ring-blue-600"
                  />
                  <span>จดจำฉันไว้ในระบบ</span>
                </label>
                <button
                  type="button"
                  onClick={() =>
                    onShowToast('กรุณาติดต่อครูผู้ดูแลห้อง PHICHAI INNO-LAB เพื่อรีเซ็ตรหัสผ่าน')
                  }
                  className="font-medium text-blue-700 hover:underline"
                >
                  ลืมรหัสผ่าน?
                </button>
              </div>

              {loginError && (
                <div className="rounded-xl border border-red-200 bg-red-50 p-3 text-xs text-red-700">
                  {loginError}
                </div>
              )}

              <button
                type="submit"
                className="w-full rounded-xl bg-blue-700 py-3 text-sm font-semibold text-white transition-colors hover:bg-blue-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-700 focus-visible:ring-offset-2"
              >
                เข้าสู่ระบบด้วย E-mail
              </button>
            </form>
          ) : (
            <form onSubmit={handleRegisterSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label htmlFor="reg-name" className="mb-1.5 block text-sm font-medium text-slate-800">
                    ชื่อ / ชื่อเล่น *
                  </label>
                  <input
                    id="reg-name"
                    type="text"
                    required
                    value={regName}
                    onChange={(e) => setRegName(e.target.value)}
                    placeholder="เช่น น้องมิน ม.2"
                    className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm text-slate-900 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600/20"
                  />
                </div>
                <div>
                  <label htmlFor="reg-role" className="mb-1.5 block text-sm font-medium text-slate-800">
                    บทบาท *
                  </label>
                  <select
                    id="reg-role"
                    value={regRole}
                    onChange={(e) => setRegRole(e.target.value as UserRole)}
                    className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600/20"
                  >
                    <option value="นักเรียน">นักเรียน (Young Innovator)</option>
                    <option value="คุณครู">คุณครูที่ปรึกษา</option>
                    <option value="ชุมชน">คนในชุมชน</option>
                  </select>
                </div>
              </div>

              <div>
                <label htmlFor="reg-email" className="mb-1.5 block text-sm font-medium text-slate-800">
                  อีเมล (E-mail) *
                </label>
                <input
                  id="reg-email"
                  type="email"
                  required
                  value={regEmail}
                  onChange={(e) => setRegEmail(e.target.value)}
                  placeholder="example@phichai.ac.th"
                  className="w-full rounded-xl border border-slate-200 px-4 py-2.5 text-sm text-slate-900 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600/20"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label htmlFor="reg-password" className="mb-1.5 block text-sm font-medium text-slate-800">
                    รหัสผ่าน (6 ตัวขึ้นไป) *
                  </label>
                  <input
                    id="reg-password"
                    type="password"
                    minLength={6}
                    required
                    value={regPassword}
                    onChange={(e) => setRegPassword(e.target.value)}
                    placeholder="อย่างน้อย 6 ตัวอักษร"
                    className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm text-slate-900 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600/20"
                  />
                </div>
                <div>
                  <label htmlFor="reg-confirm" className="mb-1.5 block text-sm font-medium text-slate-800">
                    ยืนยันรหัสผ่าน *
                  </label>
                  <input
                    id="reg-confirm"
                    type="password"
                    minLength={6}
                    required
                    value={regConfirm}
                    onChange={(e) => setRegConfirm(e.target.value)}
                    placeholder="กรอกรหัสผ่านอีกครั้ง"
                    className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm text-slate-900 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600/20"
                  />
                </div>
              </div>

              {regError && (
                <div className="rounded-xl border border-red-200 bg-red-50 p-3 text-xs text-red-700">
                  {regError}
                </div>
              )}

              <button
                type="submit"
                className="w-full rounded-xl bg-emerald-600 py-3 text-sm font-semibold text-white transition-colors hover:bg-emerald-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600 focus-visible:ring-offset-2"
              >
                สร้างบัญชี PHICHAI INNO-LAB
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
