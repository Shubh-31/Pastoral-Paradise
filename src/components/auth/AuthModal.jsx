"use client";
import React, { useState } from "react";
import { X, Eye, EyeOff } from "lucide-react";
import FormInput from "../common/FormInput";
import { useAppStore } from "@/store/store";
import { login, signup } from "@/lib/auth";
import { useRouter } from "next/navigation";

const AuthModal = () => {
  const { setAuthModal, setIsLoggedIn, setUserInfo, authMode } = useAppStore();
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [userRole, setUserRole] = useState("");
  const [loginFail, setLoginFail] = useState(false);
  const [errors, setErrors] = useState({});
  const [alert, setAlert] = useState("");
  const isValidEmail = (email) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

  const validateSignup = () => {
    const newErrors = {};

    if (!firstName.trim()) newErrors.firstName = "First name cannot be blank";
    if (!lastName.trim()) newErrors.lastName = "Last name cannot be blank";

    if (!email.trim()) newErrors.email = "Email cannot be blank";
    else if (!isValidEmail(email))
      newErrors.email = "Enter a valid email address";

    if (!password.trim()) newErrors.password = "Password cannot be blank";
    if (!userRole) newErrors.userRole = "Please select a role";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const isSignupDisabled =
    !firstName ||
    !lastName ||
    !email ||
    !password ||
    !userRole ||
    !isValidEmail(email);

  const handleLogin = async () => {
    if (!email || !password) return;

    const role =
      email === "admin" ? "admin" : isValidEmail(email) ? "user" : "";

    if (!role) return;

    const data = await login(email, password, role);

    if (data.status) {
      const user = data.data[0];

      setUserInfo(user);
      setIsLoggedIn(true);
      setAuthModal(false);

      sessionStorage.setItem("userInfo", JSON.stringify(user));
      sessionStorage.setItem("isLoggedIn", "true");

      if (user.userRole === "admin") {
        sessionStorage.setItem("farmhouseOwnerUserId", user.userId);
      }
    } else {
      setLoginFail(true);
    }
  };

  const handleSignup = async () => {
    if (!validateSignup()) return;

    setAlert(""); // clear old alerts

    const roleToSend = userRole === "Host" ? "admin" : "user";

    const data = await signup(email, firstName, lastName, password, roleToSend);

    if (data?.status) {
      const user = data.data[0];

      setUserInfo(user);
      setIsLoggedIn(true);
      setAuthModal(false);

      sessionStorage.setItem("userInfo", JSON.stringify(user));
      sessionStorage.setItem("isLoggedIn", "true");

      router.push("/profilepage");
    } else {
      // 👇 handle known backend issue
      if (
        data?.returnMessage ===
        "An unexpected error.Please contact administrator."
      ) {
        setAlert("Email already exists. Please use a different email.");
      } else {
        setAlert(data?.returnMessage || "Signup failed. Please try again.");
      }
    }
  };

  return (
    <div className="relative z-50">
      <div className="fixed inset-0 bg-black/40 backdrop-blur-sm" />

      <div className="fixed inset-0 flex items-center justify-center p-4">
        <div className="w-full max-w-xl bg-gray-100 rounded-xl shadow-xl">
          <div className="flex items-center justify-center border-b p-4 relative">
            <span className="text-lg font-semibold">
              {authMode === "login" ? "Login" : "Sign Up"}
            </span>
            <button
              onClick={() => setAuthModal(false)}
              className="absolute right-4 text-gray-500 hover:text-red-500"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              authMode === "login" ? handleLogin() : handleSignup();
            }}
            className="p-6 space-y-4"
          >
            <h3 className="text-xl font-medium text-center">
              Welcome to Pastoral Paradise
            </h3>

            {authMode === "signup" && (
              <>
                <FormInput
                  placeholder="First Name *"
                  values={firstName}
                  setValue={setFirstName}
                />
                {errors.firstName && (
                  <p className="text-red-500 text-xs">{errors.firstName}</p>
                )}

                <FormInput
                  placeholder="Last Name *"
                  values={lastName}
                  setValue={setLastName}
                />
                {errors.lastName && (
                  <p className="text-red-500 text-xs">{errors.lastName}</p>
                )}

                <select
                  className="w-full p-2 border border-gray-300 rounded-md text-sm"
                  value={userRole}
                  onChange={(e) => setUserRole(e.target.value)}
                >
                  <option value="">Select Role</option>
                  <option value="User">User</option>
                  <option value="Host">Host</option>
                </select>
                {errors.userRole && (
                  <p className="text-red-500 text-xs">{errors.userRole}</p>
                )}
              </>
            )}

            <FormInput
              placeholder="Email *"
              values={email}
              setValue={setEmail}
            />
            {errors.email && (
              <p className="text-red-500 text-xs">{errors.email}</p>
            )}

            {/* Password with Show / Hide */}
            <div className="relative">
              <FormInput
                type={showPassword ? "text" : "password"}
                placeholder="Password *"
                values={password}
                setValue={setPassword}
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500"
              >
                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>
            {errors.password && (
              <p className="text-red-500 text-xs">{errors.password}</p>
            )}

            {loginFail && authMode === "login" && (
              <p className="text-red-500 text-sm font-semibold">
                Incorrect credentials. Please try again.
              </p>
            )}

            {alert && authMode === "signup" && (
              <p className="text-red-500 text-sm font-semibold text-center">
                {alert}
              </p>
            )}

            <button
              type="submit"
              disabled={authMode === "signup" && isSignupDisabled}
              className={`w-full py-3 text-white text-base font-semibold rounded-md transition
                ${
                  authMode === "signup" && isSignupDisabled
                    ? "bg-gray-400 cursor-not-allowed"
                    : "bg-pastoral-theme-color hover:opacity-90"
                }`}
            >
              {authMode === "login" ? "Login" : "Sign Up"}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default AuthModal;
