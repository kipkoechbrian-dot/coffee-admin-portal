export default function SearchBar({ setSearch }) {
  return (
    <input
      type="text"
      placeholder="Search coffee..."
      onChange={(e) => setSearch(e.target.value)}
    />
  );
}