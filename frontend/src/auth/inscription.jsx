import { useState } from "react";
import { FiChevronDown, FiEye, FiEyeOff, FiX } from "react-icons/fi";

export const Inscription = ({ onClose, onSwitchToLogin }) => {
  const [form, setForm] = useState({
    prenom: "",
    nom: "",
    email: "",
    cycle: "",
    annee: "",
    password: "",
    confirmPassword: "",
  });
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const handleSubmit = (event) => {
    event.preventDefault();
  };

  const handleChange = (key) => (event) => {
    setForm((prev) => ({ ...prev, [key]: event.target.value }));
  };

  return (
    <div className="relative mx-auto w-full max-w-md max-h-[90vh] overflow-y-auto rounded-2xl bg-white p-4 text-slate-900 shadow-2xl sm:p-6 md:p-7">
      <button
        type="button"
        onClick={onClose}
        className="absolute right-4 top-4 text-slate-500 transition hover:text-slate-800"
        aria-label="Fermer"
      >
        <FiX className="h-5 w-5" />
      </button>

      <div className="mx-auto mb-5 flex w-fit flex-col items-center">
       <img src="" alt="logo" />
      </div>

      <h2 className="mb-1 text-2xl font-bold">Inscription à HECM</h2>
      <p className="mb-5 text-sm text-slate-500">
        Créez votre compte étudiant pour accéder à la plateforme
      </p>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="grid gap-3 md:grid-cols-2">
          <div>
            <label className="mb-1 block text-sm font-semibold">Prénom*</label>
            <input
              type="text"
              value={form.prenom}
              onChange={handleChange("prenom")}
              placeholder="Prénom"
              className="w-full rounded-xl border border-slate-200 bg-slate-100 px-4 py-3 text-base text-slate-700 outline-none transition focus:ring-2 focus:ring-blue-500"
            />
          </div>
          <div>
            <label className="mb-1 block text-sm font-semibold">Nom*</label>
            <input
              type="text"
              value={form.nom}
              onChange={handleChange("nom")}
              placeholder="Nom"
              className="w-full rounded-xl border border-slate-200 bg-slate-100 px-4 py-3 text-base text-slate-700 outline-none transition focus:ring-2 focus:ring-blue-500"
            />
          </div>
        </div>

        <div>
          <label className="mb-1 block text-sm font-semibold">Email*</label>
          <input
            type="email"
            value={form.email}
            onChange={handleChange("email")}
            placeholder="prenom.nom@hecm.edu"
            className="w-full rounded-xl border border-slate-200 bg-slate-100 px-4 py-3 text-base text-slate-700 outline-none transition focus:ring-2 focus:ring-blue-500"
          />
        </div>

        <div className="grid gap-3 md:grid-cols-2">
          <div>
            <label className="mb-1 block text-sm font-semibold">Cycle</label>
            <div className="relative">
              <select
                value={form.cycle}
                onChange={handleChange("cycle")}
                className="w-full appearance-none rounded-xl border border-slate-200 bg-slate-100 px-4 py-3 text-base text-slate-500 outline-none transition focus:ring-2 focus:ring-blue-500"
              >
                <option value="">Sélectionner</option>
                <option value="licence">Licence</option>
                <option value="master">Master</option>
                <option value="doctorat">Doctorat</option>
              </select>
              <FiChevronDown className="pointer-events-none absolute right-4 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400" />
            </div>
          </div>
          <div>
            <label className="mb-1 block text-sm font-semibold">Année</label>
            <div className="relative">
              <select
                value={form.annee}
                onChange={handleChange("annee")}
                className="w-full appearance-none rounded-xl border border-slate-200 bg-slate-100 px-4 py-3 text-base text-slate-500 outline-none transition focus:ring-2 focus:ring-blue-500"
              >
                <option value="">Sélectionner</option>
                <option value="1">1ère année</option>
                <option value="2">2ème année</option>
                <option value="3">3ème année</option>
                <option value="4">4ème année</option>
                <option value="5">5ème année</option>
              </select>
              <FiChevronDown className="pointer-events-none absolute right-4 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400" />
            </div>
          </div>
        </div>

        <div>
          <label className="mb-1 block text-sm font-semibold">Mot de passe</label>
          <div className="relative">
            <input
              type={showPassword ? "text" : "password"}
              value={form.password}
              onChange={handleChange("password")}
              placeholder="........"
              className="w-full rounded-xl border border-slate-200 bg-slate-100 px-4 py-3 pr-12 text-base text-slate-700 outline-none transition focus:ring-2 focus:ring-blue-500"
            />
            <button
              type="button"
              onClick={() => setShowPassword((value) => !value)}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 transition hover:text-slate-600"
              aria-label="Afficher le mot de passe"
            >
              {showPassword ? <FiEyeOff className="h-5 w-5" /> : <FiEye className="h-5 w-5" />}
            </button>
          </div>
        </div>

        <div>
          <label className="mb-1 block text-sm font-semibold">Confirmer le mot de passe</label>
          <div className="relative">
            <input
              type={showConfirmPassword ? "text" : "password"}
              value={form.confirmPassword}
              onChange={handleChange("confirmPassword")}
              placeholder="........"
              className="w-full rounded-xl border border-slate-200 bg-slate-100 px-4 py-3 pr-12 text-base text-slate-700 outline-none transition focus:ring-2 focus:ring-blue-500"
            />
            <button
              type="button"
              onClick={() => setShowConfirmPassword((value) => !value)}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 transition hover:text-slate-600"
              aria-label="Afficher la confirmation du mot de passe"
            >
              {showConfirmPassword ? <FiEyeOff className="h-5 w-5" /> : <FiEye className="h-5 w-5" />}
            </button>
          </div>
        </div>

        <p className="text-sm text-slate-600">
          En vous inscrivant, vous acceptez nos{" "}
          <a href="#" className="text-blue-600 hover:underline">
            conditions d'utilisation
          </a>{" "}
          et notre{" "}
          <a href="#" className="text-blue-600 hover:underline">
            politique de confidentialité
          </a>
          .
        </p>

        <button
          type="submit"
          className="w-full rounded-xl bg-slate-950 py-3 text-base font-semibold text-white transition hover:bg-slate-800"
        >
          S'inscrire
        </button>

        <p className="pt-1 text-center text-sm text-slate-600">
          Vous avez déjà un compte ?{" "}
          <button type="button" onClick={onSwitchToLogin} className="font-semibold text-blue-600 hover:underline">
            Se connecter
          </button>
        </p>
      </form>
    </div>
  );
};
