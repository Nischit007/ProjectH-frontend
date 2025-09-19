import React, { useMemo } from 'react';
import { NavLink } from 'react-router';

import { NavLinks } from '@/constants';
import { getIconsHandler } from '@/utils';
import { useAuthorization } from '@/hooks';

import { ProfileMenu, ResidentSearch, SwtichHome } from './component';

interface PageLayoutProps {
  children: React.ReactElement;
}

export default function PageLayout({ children }: PageLayoutProps) {
  const { haveAccess, profile, isSuperAdmin } = useAuthorization();
  const authorizedNavLinks = useMemo(() => {
    return NavLinks.filter((e) => haveAccess(e?.accessBy));
  }, [profile?.type]);
  return (
    <main
      className={`hide-scrollbar grid h-screen w-screen grid-cols-[100px_auto] overflow-scroll`}
    >
      {/* Sidebar */}
      <aside className="h-full bg-white">
        {/* Logo Section */}
        <div
          className={`border-layout-border flex h-[70px] items-center justify-center border-r border-b px-4`}
        >
          <img
            className={'h-[30px]'}
            alt="logo"
            src={'/images/logo/Logo-sm.svg'}
          />
        </div>

        {/* Navigation Section */}
        <div
          className={`border-layout-border z-10 flex h-[calc(100%-70px)] w-[100px] flex-col gap-3 border-r bg-white px-4 py-5`}
        >
          <nav className="flex flex-col gap-2">
            {authorizedNavLinks.map(({ path, name, icon }, key) => {
              const Icon = getIconsHandler(icon);
              return (
                <NavLink
                  key={key}
                  to={path}
                  className={`flex flex-col items-center gap-1`}
                >
                  {({ isActive }) => (
                    <>
                      <div
                        className={`rounded-md p-2 ${isActive ? 'bg-gray-200' : ''} hover:bg-gray-200`}
                      >
                        <Icon
                          className={`text-base ${
                            isActive ? 'text-text-primary' : 'text-[#283c50]'
                          } hover:text-text-primary`}
                        />
                      </div>

                      <span
                        className={`text-center text-[10px] font-medium ${
                          isActive ? 'text-text-primary' : 'text-[#283c50]'
                        } hover:text-text-primary`}
                      >
                        {name}
                      </span>
                    </>
                  )}
                </NavLink>
              );
            })}
          </nav>
        </div>
      </aside>

      {/* Main Content Area */}
      <section className="hide-scrollbar h-full overflow-scroll">
        {/* Header */}
        <header
          className={`border-layout-border flex h-[70px] items-center justify-between border-b bg-white px-4`}
        >
          <div className="flex items-center gap-2">
            {!isSuperAdmin && (
              <>
                <SwtichHome />
                <ResidentSearch />
              </>
            )}
          </div>
          <ProfileMenu />
        </header>
        <div
          className={`hide-scrollbar h-[calc(100%-70px)] w-full overflow-scroll`}
        >
          {children}
        </div>
      </section>
    </main>
  );
}
