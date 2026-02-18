import { useState } from "react";
import { FiMenu, FiX } from "react-icons/fi";
import { SearchBar } from "../components/SearchBar";
import { BtnLogin } from "../components/BtnLogin";
import { BtnRegister } from "../components/BtnRegister";
import { Connexion } from "../auth/connexion";
import { Inscription } from "../auth/inscription";

export const Navbar = () => {
  const [showLoginModal, setShowLoginModal] = useState(false);
  const [showRegisterModal, setShowRegisterModal] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <header className="fixed inset-x-0 top-0 z-40 bg-transparent py-3 sm:py-4 lg:py-5">
      <nav className="container mx-auto flex flex-col gap-3 px-4 sm:px-6 lg:flex-row lg:items-center lg:justify-between lg:gap-6">
        <div className="flex items-center justify-between">
          <a href="#" className="flex items-center gap-6 lg:justify-start">
            <img src="" alt="logo" className="h-7 w-auto sm:h-8" />
            <span className="text-sm font-medium sm:text-base lg:text-lg">Archives académiques</span>
          </a>

          {/* Mobile menu button */}
          <button
            type="button"
            className="rounded-md p-2 text-slate-700 hover:bg-slate-100 lg:hidden"
            onClick={() => setIsMobileMenuOpen((value) => !value)}
            aria-label="Ouvrir le menu"
            aria-expanded={isMobileMenuOpen}
          >
            {isMobileMenuOpen ? <FiX className="h-5 w-5" /> : <FiMenu className="h-5 w-5" />}
          </button>
        </div>

          {/* Mobile menu  */}
        <div className={`${isMobileMenuOpen ? "flex" : "hidden"} flex-col gap-3 lg:flex lg:w-full lg:flex-row lg:items-center`}>

          {/* Bar de recherche */}
          <div className="order-3 w-full lg:order-2 lg:flex-1 lg:px-4">
            <SearchBar />
          </div>

          {/* Boutons de connexion et d'inscription */}
          <div className="order-2 flex items-center justify-center gap-2 sm:gap-3 lg:order-3 lg:justify-end">
            <BtnLogin
              size="sm"
              onClick={() => {
                setShowLoginModal(true);
                setShowRegisterModal(false);
                setIsMobileMenuOpen(false);
              }}
            >
              Se connecter
            </BtnLogin>

            <BtnRegister
              size="sm"
              onClick={() => {
                setShowRegisterModal(true);
                setShowLoginModal(false);
                setIsMobileMenuOpen(false);
              }}
            >
              S'inscrire
            </BtnRegister>
          </div>
        </div>

      
        {/* Modales de connexion et d'inscription */}      
        {(showLoginModal || showRegisterModal) && (
          <div className="fixed inset-0 z-50 overflow-y-auto bg-black/50 p-3 sm:p-4">
            <div className="flex min-h-full items-start justify-center py-4 sm:items-center sm:py-6">
              <div className="relative w-full">
                {showLoginModal && (
                  <Connexion
                    onClose={() => setShowLoginModal(false)}
                    onSwitchToRegister={() => {
                      setShowLoginModal(false);
                      setShowRegisterModal(true);
                    }}
                  />
                )}
                {showRegisterModal && (
                  <Inscription
                    onClose={() => setShowRegisterModal(false)}
                    onSwitchToLogin={() => {
                      setShowRegisterModal(false);
                      setShowLoginModal(true);
                    }}
                  />
                )}
              </div>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
};
