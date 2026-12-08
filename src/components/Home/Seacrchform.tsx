import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search } from 'lucide-react';

const SearchBar = () => {
    const [searchTerm, setSearchTerm] = useState('');
    const navigate = useNavigate();

    const handleSearch = (e?: React.FormEvent) => {
        e?.preventDefault();
        if (searchTerm.trim()) {
            navigate(`/search?searchTerm=${encodeURIComponent(searchTerm.trim())}`);
        }
    };

    return (
        <form
            onSubmit={handleSearch}
            className="mt-8 flex w-full max-w-xl items-center gap-2 rounded-2xl border border-white/15 bg-white/10 p-2 shadow-2xl backdrop-blur-xl"
        >
            <Search className="ml-3 h-5 w-5 shrink-0 text-white/60" />
            <input
                type="text"
                placeholder="Search bikes by name…"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full bg-transparent px-2 py-2.5 text-base text-white placeholder:text-white/50 focus:outline-none"
            />
            <button
                type="submit"
                className="shrink-0 rounded-xl bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground transition hover:brightness-110"
            >
                Search
            </button>
        </form>
    );
};

export default SearchBar;
