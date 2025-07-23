import { MyButton } from '@/components';
import React from 'react';

export default function LoginPage() {
  return (
    <div className="flex items-center justify-center bg-gradient-to-r from-[#e9ecef] from-[50%] to-[#f3f4f7] to-[50%] h-screen w-screen">
      <div className="grid grid-cols-1 sm:grid-cols-2 bg-white rounded-xl w-[50%] h-[700px] overflow-hidden">
        {/* Login form container */}
        <div className="flex flex-col gap-5 bg-white p-10">
          <div className="flex flex-col gap-5">
            <h2 className="font-bold text-xl">Login</h2>
            <div className="flex flex-col gap-2">
              <span className="font-semibold text-sm">
                Login to you account
              </span>
              <p className="text-xs text-text-secondary">
                Thank you for get back, let's access our system.
              </p>
            </div>
          </div>
          <div>
            <MyButton block name="LOGIN" />
          </div>
        </div>

        {/* Login image container */}
        <div className="relative flex items-center justify-center bg-brand-blue sm:order-last order-first">
          <div className="shadow-2xl absolute h-[50px] w-[50px] left-[-25px] bg-white p-2 rounded-full">
            <img alt="logo" src="images/logo/Logo-sm.svg" />
          </div>
          <img
            // className="h-[300px]"
            alt="login-image"
            src="images/misc/login.png"
          />
        </div>
      </div>
    </div>
  );
}
