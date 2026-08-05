import { FaSearch, FaRedoAlt } from "react-icons/fa";
import "./../styles/training.css";

interface SearchBarProps {
  searchText: string;
  onSearchChange: (value: string) => void;
  onReset: () => void;
}

const SearchBar = ({
  searchText,
  onSearchChange,
  onReset,
}: SearchBarProps) => {
  return (
    <div className="search-container">

      <div className="search-box">

        <FaSearch className="search-icon" />

        <input
          type="text"
          placeholder="Search employee, course or trainer..."
          value={searchText}
          onChange={(e) => onSearchChange(e.target.value)}
        />

      </div>

      <button className="reset-btn" onClick={onReset}>
        <FaRedoAlt />
        Reset
      </button>

    </div>
  );
};

export default SearchBar;