import React, { useState } from 'react';
import { NavLink } from 'react-router';
import { NavLinks } from '@/constants';
import { AppIconType } from '@/interfaces';
import { getIconsHandler } from '@/utils';

interface PageLayoutProps {
  children: React.ReactElement;
}

export default function PageLayout({ children }: PageLayoutProps) {
  const [isCollapsed, setCollapsed] = useState(false);
  const [isHovered, setMenuHover] = useState(false);

  const MenuIcon = getIconsHandler(AppIconType.MENU);
  const RightIcon = getIconsHandler(AppIconType.RIGHT);
  const DotIcon = getIconsHandler(AppIconType.DOTS);

  const sidebarWidth = isCollapsed
    ? 'grid-cols-[100px_auto]'
    : 'grid-cols-[280px_auto]';
  const sidebarLogo = isCollapsed
    ? '/images/logo/Logo-sm.svg'
    : '/images/logo/Logo.svg';
  const sidebarLogoHeight = isCollapsed ? 'h-[40px]' : 'h-[30px]';
  const navContainerWidth = isHovered ? 'w-[280px] absolute' : 'w-full';

  return (
    <main className={`grid ${sidebarWidth} h-screen w-screen`}>
      {/* Sidebar */}
      <aside className="relative bg-white">
        {/* Logo Section */}
        <div
          className={`flex items-center ${isCollapsed ? 'justify-center' : ''} 
                      h-[70px] px-4 border-b border-r border-layout-border`}
        >
          <img className={sidebarLogoHeight} alt="logo" src={sidebarLogo} />
        </div>

        {/* Navigation Section */}
        <div
          onMouseEnter={() => setMenuHover(true)}
          onMouseLeave={() => setMenuHover(false)}
          className={`flex flex-col gap-3 py-5 px-4 ${navContainerWidth} 
                      bg-white h-full z-10 border-r border-layout-border`}
        >
          {isCollapsed && !isHovered ? (
            <div className="flex justify-center">
              <DotIcon />
            </div>
          ) : (
            <span className="text-xs text-text-secondary">NAVIGATION</span>
          )}

          <nav className="flex flex-col gap-1">
            {NavLinks.map(({ path, name, icon }, key) => {
              const Icon = getIconsHandler(icon);
              return (
                <NavLink
                  key={key}
                  to={path}
                  className={({ isActive }) =>
                    `flex ${isCollapsed && !isHovered ? 'justify-center' : ''} 
                     items-center gap-4 px-[15px] p-[10px] rounded-md
                     ${isActive ? 'bg-gray-200' : ''} hover:bg-gray-200`
                  }
                >
                  {({ isActive }) => (
                    <>
                      <Icon
                        className={`text-base ${
                          isActive ? 'text-text-primary' : 'text-[#283c50]'
                        } hover:text-text-primary`}
                      />
                      {(isHovered || !isCollapsed) && (
                        <span
                          className={`text-xs font-semibold ${
                            isActive ? 'text-text-primary' : 'text-[#283c50]'
                          } hover:text-text-primary`}
                        >
                          {name}
                        </span>
                      )}
                    </>
                  )}
                </NavLink>
              );
            })}
          </nav>
        </div>
      </aside>

      {/* Main Content Area */}
      <section>
        {/* Header */}
        <header className="flex items-center h-[70px] px-4 border-b bg-white border-layout-border">
          <button
            onClick={() => setCollapsed((prev) => !prev)}
            className="text-xl text-text-primary cursor-pointer"
          >
            {isCollapsed ? <RightIcon /> : <MenuIcon />}
          </button>
        </header>

        {/* Page Content */}
        <div className="p-4">{children}</div>
      </section>
    </main>
  );
}
