import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import ThemeToggle from './ThemeToggle'
import { User, Mail, Phone, Lock, Eye, EyeOff, ArrowLeft, KeyRound } from 'lucide-react'

const GoogleIcon = () => (
  <svg className="w-5 h-5 mr-2" viewBox="0 0 24 24">
    <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 0 1-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1z" fill="#4285F4" />
    <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853" />
    <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05" />
    <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l2.85 2.22c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335" />
  </svg>
)

export default function Signup() {
  const navigate = useNavigate()

  const [showPassword, setShowPassword] = useState(false)
  const [showConfirmPassword, setShowConfirmPassword] = useState(false)
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    ph_number: "",
    password: "",
    confirm_password: ""
  });

  const [signupError, setSignupError] = useState("")
  const [signingUp, setSigningUp] = useState(false)

  // OTP popup state
  const [showOtpPopup, setShowOtpPopup] = useState(false)
  const [otp, setOtp] = useState("")
  const [otpError, setOtpError] = useState("")
  const [verifying, setVerifying] = useState(false)

  const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;

  const handleSignup = async (e) => {
    e.preventDefault();
    setSignupError("")

    if (formData.password !== formData.confirm_password) {
      setSignupError("Passwords do not match")
      return;
    }

    setSigningUp(true)
    try {
      const response = await fetch(
        `${API_BASE_URL}/sigin`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify({
            name: formData.name,
            email: formData.email,
            ph_number: formData.ph_number,
            password: formData.password,
            confirm_password: formData.confirm_password
          })
        }
      );

      const data = await response.json();

      if (!response.ok) {
  let message = "Something went wrong. Please try again.";

  if (typeof data.detail === "string") {
    message = data.detail;
  } else if (Array.isArray(data.detail)) {
    message = data.detail
      .map((d) => {
        const field = d.loc?.[d.loc.length - 1];
        const msg = (d.msg || "").replace(/^Value error, /, "");
        return field && field !== "body" ? `${field}: ${msg}` : msg;
      })
      .join(". ");
  }

  setSignupError(message);
  return;
}

      // signup accepted, OTP has been sent — open the popup
      setOtp("")
      setOtpError("")
      setShowOtpPopup(true)
    } catch (err) {
      setSignupError("Could not reach the server. Please try again.")
    } finally {
      setSigningUp(false)
    }
  };

  const handleVerifyOtp = async (e) => {
    e.preventDefault();
    setOtpError("")

    if (!otp.trim()) {
      setOtpError("Please enter the OTP")
      return;
    }

    setVerifying(true)
    try {
      const response = await fetch(
        `${API_BASE_URL}/verify-otp`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify({
            email: formData.email,
            otp: otp
          })
        }
      );

      const data = await response.json();

      if (!response.ok) {
        setOtpError(data.detail || "Verification failed. Please try again.")
        return;
      }

      localStorage.setItem("access_token", data.access_token)
      navigate("/")
    } catch (err) {
      setOtpError("Could not reach the server. Please try again.")
    } finally {
      setVerifying(false)
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-cover bg-center bg-no-repeat relative" style={{ backgroundImage: "url('/hero.jpeg')" }}>
      <div className="absolute inset-0 dark:bg-black/60" />

      <ThemeToggle className="absolute top-4 right-4 z-20 bg-card/90 backdrop-blur" />

      <div className="relative z-10 w-full max-w-[440px] mx-4">
        <div className="bg-card/95 backdrop-blur-lg rounded-[20px] shadow-15xxl p-8 md:p-10">
          <Link to="/" className="inline-flex items-center text-sm text-link font-medium hover:text-link-hover mb-6">
            <ArrowLeft size={16} className="mr-1" />
            Back to Home
          </Link>
          <div className="flex flex-col items-center mb-8">
            <svg width="40" height="40" viewBox="0 0 36 36" fill="none" xmlns="http://www.w3.org/2000/svg" className="mb-4">
              <rect width="36" height="36" rx="8" className="fill-logo" />
              <path d="M9 20 L18 12 L27 20" stroke="#F5821F" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
              <rect x="12" y="19" width="12" height="8" rx="1.5" fill="white" />
            </svg>
            <h1 className="text-[28px] font-bold text-navy text-center leading-tight">Create your account</h1>
            <p className="text-sm text-muted mt-2 text-center">Join HeriNest and find your perfect stay.</p>
          </div>

          {signupError && (
            <div className="mb-4 text-sm text-red-600 bg-red-50 border border-red-200 rounded-lg px-3 py-2">
              {signupError}
            </div>
          )}

          <form className="space-y-5" onSubmit={handleSignup}>
            <div>
              <label className="block text-xs font-semibold text-navy mb-1.5 tracking-wide">Full Name</label>
              <div className="relative">
                <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-muted">
                  <User size={18} />
                </span>
                  <input
                    type="text"
                    placeholder="Enter your full name"
                    value={formData.name}
                    onChange={(e) =>
                      setFormData({ ...formData, name: e.target.value })
                    }
                    className="w-full bg-transparent pl-11 pr-4 py-3 rounded-xl border border-border-light text-sm text-navy placeholder:text-muted focus:outline-none focus:ring-2 focus:ring-brand-blue/20 focus:border-brand-blue transition-all duration-200 hover:shadow-[0_4px_14px_rgba(29,78,216,0.45)] hover:-translate-y-0.5"
                  />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-navy mb-1.5 tracking-wide">Email Address</label>
              <div className="relative">
                <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-muted">
                  <Mail size={18} />
                </span>
                  <input
                    type="email"
                    placeholder="Enter your email"
                    value={formData.email}
                    onChange={(e) =>
                      setFormData({ ...formData, email: e.target.value })
                    }
                    className="w-full bg-transparent pl-11 pr-4 py-3 rounded-xl border border-border-light text-sm text-navy placeholder:text-muted focus:outline-none focus:ring-2 focus:ring-brand-blue/20 focus:border-brand-blue transition-all duration-200 hover:shadow-[0_4px_14px_rgba(29,78,216,0.45)] hover:-translate-y-0.5"
                  />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-navy mb-1.5 tracking-wide">Phone Number</label>
              <div className="relative">
                <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-muted">
                  <Phone size={18} />
                </span>
                  <input
                    type="tel"
                    placeholder="Enter your phone number"
                    value={formData.ph_number}
                    onChange={(e) =>
                      setFormData({ ...formData, ph_number: e.target.value })
                    }
                    className="w-full bg-transparent pl-11 pr-4 py-3 rounded-xl border border-border-light text-sm text-navy placeholder:text-muted focus:outline-none focus:ring-2 focus:ring-brand-blue/20 focus:border-brand-blue transition-all duration-200 hover:shadow-[0_4px_14px_rgba(29,78,216,0.45)] hover:-translate-y-0.5"
                  />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-navy mb-1.5 tracking-wide">Password</label>
              <div className="relative">
                <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-muted">
                  <Lock size={18} />
                </span>
                  <input
                    type={showPassword ? "text" : "password"}
                    placeholder="Create a password"
                    value={formData.password}
                    onChange={(e) =>
                      setFormData({ ...formData, password: e.target.value })
                    }
                    className="w-full bg-transparent pl-11 pr-4 py-3 rounded-xl border border-border-light text-sm text-navy placeholder:text-muted focus:outline-none focus:ring-2 focus:ring-brand-blue/20 focus:border-brand-blue transition-all duration-200 hover:shadow-[0_4px_14px_rgba(29,78,216,0.45)] hover:-translate-y-0.5"
                  />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 text-muted hover:text-navy transition"
                >
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-navy mb-1.5 tracking-wide">Confirm Password</label>
              <div className="relative">
                <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-muted">
                  <Lock size={18} />
                </span>
                  <input
                    type={showConfirmPassword ? "text" : "password"}
                    placeholder="Confirm your password"
                    value={formData.confirm_password}
                    onChange={(e) =>
                      setFormData({ ...formData, confirm_password: e.target.value })
                    }
                    className="w-full bg-transparent pl-11 pr-4 py-3 rounded-xl border border-border-light text-sm text-navy placeholder:text-muted focus:outline-none focus:ring-2 focus:ring-brand-blue/20 focus:border-brand-blue transition-all duration-200 hover:shadow-[0_4px_14px_rgba(29,78,216,0.45)] hover:-translate-y-0.5"
                  />
                <button
                  type="button"
                  onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 text-muted hover:text-navy transition"
                >
                  {showConfirmPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
            </div>

            <button
              type="submit"
              disabled={signingUp}
              className="w-full bg-brand-blue text-white font-semibold text-sm py-3 rounded-xl hover:bg-brand-blue-hover transition mt-2 disabled:opacity-60"
            >
              {signingUp ? "Signing up..." : "Sign Up"}
            </button>
          </form>

          <div className="flex items-center gap-4 my-6">
            <div className="flex-1 h-px bg-border-light" />
            <span className="text-xs text-muted font-medium">or</span>
            <div className="flex-1 h-px bg-border-light" />
          </div>

          <button
            type="button"
            className="w-full flex items-center justify-center border border-border-light text-navy text-sm font-medium py-3 rounded-xl hover:bg-surface-light transition"
          >
            <GoogleIcon />
            Sign up with Google
          </button>

          <p className="text-center text-sm text-muted mt-6">
            Already have an account?{' '}
            <Link to="/login" className="text-link font-medium hover:text-link-hover">
              Login
            </Link>
          </p>
        </div>
      </div>

      {showOtpPopup && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 px-4">
          <div className="bg-card w-full max-w-[380px] rounded-[20px] shadow-15xxl p-8">
            <div className="flex flex-col items-center mb-6">
              <div className="w-12 h-12 rounded-full bg-brand-blue/10 flex items-center justify-center mb-4">
                <KeyRound size={22} className="text-brand-blue" />
              </div>
              <h2 className="text-xl font-bold text-navy text-center">Verify your email</h2>
              <p className="text-sm text-muted mt-1 text-center">
                Enter the code we sent to <span className="font-medium text-navy">{formData.email}</span>
              </p>
            </div>

            <form onSubmit={handleVerifyOtp} className="space-y-4">
              <div>
                <input
                  type="text"
                  inputMode="numeric"
                  autoFocus
                  placeholder="Enter OTP"
                  value={otp}
                  onChange={(e) => setOtp(e.target.value)}
                  className="w-full text-center tracking-[0.3em] bg-transparent px-4 py-3 rounded-xl border border-border-light text-lg font-semibold text-navy placeholder:text-muted placeholder:tracking-normal placeholder:text-sm focus:outline-none focus:ring-2 focus:ring-brand-blue/20 focus:border-brand-blue transition-all duration-200"
                />
              </div>

              {otpError && (
                <div className="text-sm text-red-600 bg-red-50 border border-red-200 rounded-lg px-3 py-2 text-center">
                  {otpError}
                </div>
              )}

              <button
                type="submit"
                disabled={verifying}
                className="w-full bg-brand-blue text-white font-semibold text-sm py-3 rounded-xl hover:bg-brand-blue-hover transition disabled:opacity-60"
              >
                {verifying ? "Verifying..." : "Verify"}
              </button>
            </form>

            <p className="text-xs text-muted text-center mt-5">
              OTP sent to your email. It is valid for 5 minutes.
            </p>
          </div>
        </div>
      )}
    </div>
  )
}