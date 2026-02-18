import { FiSearch } from "react-icons/fi";

export const SearchBar = () => {
  return (
    <div className="relative mx-auto w-full max-w-3xl">
      <FiSearch className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400 sm:h-5 sm:w-5" />
      <input
        type="text"
        className="block w-full rounded-xl border border-gray-300 bg-gray-50 px-3 py-2 pl-9 text-sm text-gray-900 shadow-sm outline-none transition-all hover:shadow-md focus:ring-2 focus:ring-green-500 sm:rounded-2xl sm:px-4 sm:py-3 sm:pl-10"
        placeholder="Rechercher..."
      />
    </div>
  );
};
