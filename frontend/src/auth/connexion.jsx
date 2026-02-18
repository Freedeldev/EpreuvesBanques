import { useState } from "react";
import { FiEye, FiEyeOff, FiX } from "react-icons/fi";

export const Connexion = ({ onClose, onSwitchToRegister }) => {
  const [showPassword, setShowPassword] = useState(false);
  const [emailOrMatricule, setEmailOrMatricule] = useState("");
  const [password, setPassword] = useState("");
  const [rememberMe, setRememberMe] = useState(false);

  const handleSubmit = (event) => {
    event.preventDefault();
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
        <div className="rounded-full bg-emerald-600 px-6 py-1.5 text-2xl font-semibold tracking-wide text-white">
          HECM
        </div>
        <div className="-mt-1 bg-red-600 px-4 py-0.5 text-sm font-medium text-white">
          Ecole Leader
        </div>
      </div>

      <h2 className="mb-1 text-2xl font-bold">Connexion à HECM</h2>
      <p className="mb-5 text-sm text-slate-500">
        Connectez-vous pour accéder à tous les documents
      </p>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="mb-1 block text-sm font-semibold">Email ou Matricule</label>
          <input
            type="text"
            value={emailOrMatricule}
            onChange={(event) => setEmailOrMatricule(event.target.value)}
            placeholder="exemple@hecm.edu"
            className="w-full rounded-xl border border-slate-200 bg-slate-100 px-4 py-3 text-base text-slate-700 outline-none transition focus:ring-2 focus:ring-blue-500"
          />
        </div>

        <div>
          <label className="mb-1 block text-sm font-semibold">Mot de passe</label>
          <div className="relative">
            <input
              type={showPassword ? "text" : "password"}
              value={password}
              onChange={(event) => setPassword(event.target.value)}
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

        <div className="flex items-center justify-between text-sm">
          <label className="flex items-center gap-2 text-slate-600">
            <input
              type="checkbox"
              checked={rememberMe}
              onChange={(event) => setRememberMe(event.target.checked)}
              className="h-4 w-4 rounded border-slate-300"
            />
            Se souvenir de moi
          </label>
          <button type="button" className="text-blue-600 hover:underline">
            Mot de passe oublié ?
          </button>
        </div>

        <button
          type="submit"
          className="w-full rounded-xl bg-slate-950 py-3 text-base font-semibold text-white transition hover:bg-slate-800"
        >
          Se connecter
        </button>

        <p className="pt-1 text-center text-sm text-slate-600">
          Pas encore de compte ?{" "}
          <button type="button" onClick={onSwitchToRegister} className="font-semibold text-blue-600 hover:underline">
            S'inscrire
          </button>
        </p>
      </form>
    </div>
  );
};
