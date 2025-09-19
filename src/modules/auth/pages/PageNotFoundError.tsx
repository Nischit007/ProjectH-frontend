import { useNavigate } from 'react-router';

import { PageLinks } from '@/constants';

export default function PageNotFoundError() {
  const navigate = useNavigate();

  function onClick() {
    // TODO: if authorized-> dashboard: login page
    navigate(PageLinks.AUTH.LOGIN);
  }

  return (
    <div className="flex h-screen w-screen items-center justify-center bg-gradient-to-r from-[#e9ecef] from-[50%] to-[#f3f4f7] to-[50%]">
      <div className="grid h-[500px] min-w-[800px] grid-cols-1 overflow-hidden rounded-xl bg-white sm:grid-cols-2">
        {/* Login form container */}
        <div className="flex flex-col gap-5 bg-white p-20">
          <div className="flex flex-col gap-2">
            <h2 className="text-[120px] font-extrabold text-[#283c50]">
              4<span className="text-[#dc3545]">0</span>4
            </h2>
            <div className="flex flex-col gap-2">
              <span className="text-xl font-semibold">Page not found</span>
              <p className="text-text-secondary text-xs">
                Sorry, the page you are looking for can't be found.<br></br>
                Please check the URL or try to a different page on our site.
              </p>
            </div>
          </div>
          <button
            onClick={onClick}
            className="w-80 cursor-pointer rounded-md border border-[#e5e7eb] bg-white px-4 py-2 text-xs"
          >
            Back Home
          </button>
        </div>

        {/* Login image container */}
        <div className="bg-brand-blue relative order-first flex items-center justify-center sm:order-last">
          <div className="absolute left-[-25px] h-[50px] w-[50px] rounded-full bg-white p-2 shadow-2xl">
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
