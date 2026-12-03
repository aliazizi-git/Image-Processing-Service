import { useFormik } from "formik";
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import * as Yup from "yup";
import api from "../../Services/api";
import notify from "../../Utils/notify";
import useAuthStore from "../../Store/authStore";
import { User, Mail, Lock, ArrowRight, Sparkles } from "lucide-react";

export default function Auth() {
  const [isLogin, setIsLogin] = useState(true);
  const navigate = useNavigate();
  const loginToStore = useAuthStore((state) => state.login);

  const loginSchema = Yup.object({
    username: Yup.string().required("Username or email is required"),
    password: Yup.string().required("Password is required"),
  });

  const registerSchema = Yup.object({
    username: Yup.string()
      .required("Username is required")
      .min(3, "Must be at least 3 characters")
      .max(20, "Maximum 20 characters"),
    email: Yup.string()
      .required("Email is required")
      .email("Invalid email format"),
    password: Yup.string()
      .required("Password is required")
      .min(8, "Must be at least 8 characters")
      .matches(
        /^(?=.*?[A-Z])(?=.*?[a-z])(?=.*?[0-9]).{8,}$/,
        "Must contain uppercase, lowercase, and a number",
      ),
  });

  const formik = useFormik({
    initialValues: {
      username: "",
      email: "",
      password: "",
    },
    validationSchema: isLogin ? loginSchema : registerSchema,
    onSubmit: async (values, { setSubmitting, resetForm }) => {
      try {
        if (isLogin) {
          const res = await api.post("/auth/login", {
            username: values.username,
            password: values.password,
          });
          const { user, token } = res.data.data;
          loginToStore(user, token);
          notify("success", `Welcome back, ${user.username}!`);
          navigate("/");
        } else {
          await api.post("/auth/register", values);
          notify("success", "Account created successfully! Please log in.");
          resetForm();
          setIsLogin(true);
        }
      } catch (error) {
        const errorMsg =
          error.response?.data?.message || "Authentication failed!";
        notify("error", errorMsg);
      } finally {
        setSubmitting(false);
      }
    },
  });

  return (
    <div className="min-h-[80vh] flex items-center justify-center px-4 py-8">
      <div className="w-full max-w-md bg-white dark:bg-slate-900 rounded-3xl shadow-2xl border border-slate-100 dark:border-slate-800 p-8 transition-all">
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-indigo-50 dark:bg-indigo-950/60 text-indigo-600 dark:text-indigo-400 mb-3 shadow-inner">
            <Sparkles className="w-7 h-7" />
          </div>
          <h2 className="text-2xl font-black tracking-tight text-slate-900 dark:text-white">
            {isLogin ? "Welcome Back" : "Create Account"}
          </h2>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
            {isLogin
              ? "Sign in to access your image processing workspace"
              : "Sign up to transform, resize and filter images"}
          </p>
        </div>

        <div className="flex p-1.5 bg-slate-100 dark:bg-slate-800/80 rounded-2xl mb-6">
          <button
            type="button"
            onClick={() => {
              setIsLogin(true);
              formik.resetForm();
            }}
            className={`flex-1 py-2.5 text-xs font-bold rounded-xl transition-all cursor-pointer ${
              isLogin
                ? "bg-white dark:bg-slate-900 text-indigo-600 dark:text-indigo-400 shadow-sm"
                : "text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-white"
            }`}
          >
            Sign In
          </button>
          <button
            type="button"
            onClick={() => {
              setIsLogin(false);
              formik.resetForm();
            }}
            className={`flex-1 py-2.5 text-xs font-bold rounded-xl transition-all cursor-pointer ${
              !isLogin
                ? "bg-white dark:bg-slate-900 text-indigo-600 dark:text-indigo-400 shadow-sm"
                : "text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-white"
            }`}
          >
            Register
          </button>
        </div>

        <form onSubmit={formik.handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
              {isLogin ? "Username or Email" : "Username"}
            </label>
            <div className="relative">
              <span className="absolute inset-y-0 left-0 flex items-center pl-3.5 text-slate-400 pointer-events-none">
                <User className="w-4 h-4" />
              </span>
              <input
                type="text"
                name="username"
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                value={formik.values.username}
                placeholder={isLogin ? "username or email" : "username"}
                className={`w-full pl-10 pr-4 py-2.5 rounded-xl border text-sm transition-all outline-none bg-slate-50/50 dark:bg-slate-800/50 text-slate-800 dark:text-slate-100 ${
                  formik.touched.username && formik.errors.username
                    ? "border-rose-500 focus:ring-2 focus:ring-rose-200 dark:focus:ring-rose-950"
                    : "border-slate-200 dark:border-slate-700 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100 dark:focus:ring-indigo-950"
                }`}
              />
            </div>
            {formik.touched.username && formik.errors.username && (
              <p className="text-xs text-rose-500 mt-1 font-medium">
                {formik.errors.username}
              </p>
            )}
          </div>

          {!isLogin && (
            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                Email Address
              </label>
              <div className="relative">
                <span className="absolute inset-y-0 left-0 flex items-center pl-3.5 text-slate-400 pointer-events-none">
                  <Mail className="w-4 h-4" />
                </span>
                <input
                  type="email"
                  name="email"
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                  value={formik.values.email}
                  placeholder="name@example.com"
                  className={`w-full pl-10 pr-4 py-2.5 rounded-xl border text-sm transition-all outline-none bg-slate-50/50 dark:bg-slate-800/50 text-slate-800 dark:text-slate-100 ${
                    formik.touched.email && formik.errors.email
                      ? "border-rose-500 focus:ring-2 focus:ring-rose-200 dark:focus:ring-rose-950"
                      : "border-slate-200 dark:border-slate-700 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100 dark:focus:ring-indigo-950"
                  }`}
                />
              </div>
              {formik.touched.email && formik.errors.email && (
                <p className="text-xs text-rose-500 mt-1 font-medium">
                  {formik.errors.email}
                </p>
              )}
            </div>
          )}

          <div>
            <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
              Password
            </label>
            <div className="relative">
              <span className="absolute inset-y-0 left-0 flex items-center pl-3.5 text-slate-400 pointer-events-none">
                <Lock className="w-4 h-4" />
              </span>
              <input
                type="password"
                name="password"
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                value={formik.values.password}
                placeholder="••••••••"
                className={`w-full pl-10 pr-4 py-2.5 rounded-xl border text-sm transition-all outline-none bg-slate-50/50 dark:bg-slate-800/50 text-slate-800 dark:text-slate-100 ${
                  formik.touched.password && formik.errors.password
                    ? "border-rose-500 focus:ring-2 focus:ring-rose-200 dark:focus:ring-rose-950"
                    : "border-slate-200 dark:border-slate-700 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100 dark:focus:ring-indigo-950"
                }`}
              />
            </div>
            {formik.touched.password && formik.errors.password && (
              <p className="text-xs text-rose-500 mt-1 font-medium">
                {formik.errors.password}
              </p>
            )}
          </div>

          <button
            type="submit"
            disabled={formik.isSubmitting}
            className="w-full py-3 px-4 bg-indigo-600 hover:bg-indigo-700 active:scale-[0.98] disabled:bg-indigo-400 text-white font-bold text-sm rounded-xl shadow-lg shadow-indigo-600/20 flex items-center justify-center gap-2 transition-all cursor-pointer mt-3"
          >
            {formik.isSubmitting ? (
              <span className="animate-pulse">Connecting...</span>
            ) : (
              <>
                <span>{isLogin ? "Sign In" : "Create Account"}</span>
                <ArrowRight className="w-4 h-4" />
              </>
            )}
          </button>
        </form>
      </div>
    </div>
  );
}
