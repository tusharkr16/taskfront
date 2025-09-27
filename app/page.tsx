"use client"
import { LoginForm } from "@/components/auth/LoginForm";
import { RegisterForm } from "@/components/auth/RegisterForm";
import { GraduationCap } from "lucide-react";
import Image from "next/image";
import { useState } from "react";

export default function Home() {
  const [isLogin, setIsLogin] = useState(true);
  return (
       <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-emerald-50 flex items-center justify-center p-4">
      <div className="w-full max-w-6xl flex items-center justify-center gap-12">
        
        <div className="hidden lg:flex flex-col items-center space-y-8 max-w-lg">
          <div className="text-center">
            <div className="flex items-center justify-center space-x-3 mb-6">
              <div className="p-4 bg-gradient-to-br from-blue-500 to-emerald-500 rounded-2xl shadow-lg">
                <GraduationCap className="h-12 w-12 text-white" />
              </div>
              <div className="text-left">
                <h1 className="text-4xl font-bold text-gray-900">EduManage</h1>
                <p className="text-gray-600">Student Management System</p>
              </div>
            </div>
            
            <div className="space-y-6 text-left">
              <div>
                <h2 className="text-2xl font-semibold text-gray-900 mb-3">
                  Streamline Your Educational Administration
                </h2>
                <p className="text-lg text-gray-600 leading-relaxed">
                  Manage student records, track academic progress, and maintain 
                  comprehensive educational data with our intuitive platform.
                </p>
              </div>
              
              <div className="grid grid-cols-1 gap-4">
                <div className="flex items-center space-x-3 p-4 bg-white/50 rounded-lg border border-white/30">
                  <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                  <span className="text-gray-700">Complete student profile management</span>
                </div>
                <div className="flex items-center space-x-3 p-4 bg-white/50 rounded-lg border border-white/30">
                  <div className="w-2 h-2 bg-emerald-500 rounded-full"></div>
                  <span className="text-gray-700">Role-based access control</span>
                </div>
                <div className="flex items-center space-x-3 p-4 bg-white/50 rounded-lg border border-white/30">
                  <div className="w-2 h-2 bg-orange-500 rounded-full"></div>
                  <span className="text-gray-700">Secure and compliant data storage</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="flex-1 max-w-md">
          {isLogin ? (
            <LoginForm onSwitchToRegister={() => setIsLogin(false)} />
          ) : (
            <RegisterForm onSwitchToLogin={() => setIsLogin(true)} />
          )}
        </div>
      </div>
    </div>
  );
}
