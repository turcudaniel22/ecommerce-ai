import React, { useState, useEffect } from "react";
import { LUXURY_CATEGORIES } from "../features/products/productsApi";

export type FilterState = {
  scent: string[];
  price: number;
  gender: string;
  sortBy: string;
};

type FilterProps = {
  initialFilters: FilterState;
  onApplyFilters: (filters: FilterState) => void;
  resultCount: number;
};

const FilterSidebar: React.FC<FilterProps> = ({ initialFilters, onApplyFilters, resultCount }) => {
  const [filters, setFilters] = useState<FilterState>(initialFilters);

  useEffect(() => {
    setFilters(initialFilters);
  }, [initialFilters]);

  const handleScentChange = (scent: string) => {
    setFilters((prevFilters) => {
      const isSelected = prevFilters.scent.includes(scent);
      const newScent = isSelected
        ? prevFilters.scent.filter((s) => scent !== s)
        : [...prevFilters.scent, scent];

      return { ...prevFilters, scent: newScent };
    });
  };

  const handlePriceChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const price = parseInt(e.target.value);
    setFilters((prevFilters) => ({ ...prevFilters, price }));
  };

  const handleGenderChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFilters((prevFilters) => ({ ...prevFilters, gender: e.target.value }));
  };

  const handleSortByChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setFilters((prevFilters) => ({ ...prevFilters, sortBy: e.target.value }));
  };

  const handleApplyFilters = () => {
    onApplyFilters(filters);
  };

  return (
    <div className="drawer-scroll-content">
      <h2 className="text-center text-2xl font-serif mb-6" style={{ fontFamily: 'Playfair Display, serif', letterSpacing: '2px' }}>FILTER BY</h2>

      {/* Scent Filter */}
      <div className="filter-section">
        <h3 className="filter-title">Scent</h3>
        <div className="category-vertical-list">
          {LUXURY_CATEGORIES.map((cat) => (
            <label key={cat} className="filter-link-block" style={{ display: 'flex', alignItems: 'center', cursor: 'pointer', gap: '10px' }}>
              <input
                type="checkbox"
                value={cat}
                checked={filters.scent.includes(cat)}
                onChange={() => handleScentChange(cat)}
                style={{ width: 'auto', margin: 0 }}
              />
              <span style={{ fontSize: '12px', textTransform: 'uppercase', letterSpacing: '1px' }}>{cat}</span>
            </label>
          ))}
        </div>
      </div>

      {/* Price Filter */}
      <div className="filter-section">
        <h3 className="filter-title">Price</h3>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
          <input
            type="range"
            min="50"
            max="500"
            step="10"
            value={filters.price}
            onChange={handlePriceChange}
            className="w-full"
            style={{ cursor: 'pointer' }}
          />
          <span className="mini" style={{ fontSize: '12px', fontWeight: 600 }}>UNDER €{filters.price}</span>
        </div>
      </div>

      {/* Gender Filter */}
      <div className="filter-section">
        <h3 className="filter-title">Gender</h3>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
          {['unisex', 'forhim', 'forher'].map((g) => (
            <label key={g} className="filter-link-block" style={{ display: 'flex', alignItems: 'center', cursor: 'pointer', gap: '10px' }}>
              <input
                type="radio"
                name="gender"
                value={g}
                checked={filters.gender === g}
                onChange={handleGenderChange}
                style={{ width: 'auto', margin: 0 }}
              />
              <span style={{ fontSize: '12px', textTransform: 'uppercase', letterSpacing: '1px' }}>
                {g === 'unisex' ? 'Unisex' : g === 'forhim' ? 'For Him' : 'For Her'}
              </span>
            </label>
          ))}
        </div>
      </div>

      {/* Sort By Filter */}
      <div className="filter-section">
        <h3 className="filter-title">Sort By</h3>
        <select
          value={filters.sortBy}
          onChange={handleSortByChange}
          style={{ 
            width: '100%', 
            padding: '12px', 
            border: '1px solid #eee', 
            borderRadius: '0', 
            fontSize: '11px', 
            textTransform: 'uppercase', 
            letterSpacing: '1px',
            background: '#fff'
          }}
        >
          <option value="popularity">Popularity</option>
          <option value="newest">Newest</option>
          <option value="price_low_high">Price: Low to High</option>
          <option value="price_high_low">Price: High to Low</option>
        </select>
      </div>

      {/* Apply Filters Button */}
      <div className="filter-cta-area" style={{ marginTop: 'auto', paddingTop: '40px' }}>
        <button
          onClick={handleApplyFilters}
          className="solid w-full"
          style={{ padding: '20px', letterSpacing: '2px', fontWeight: 600 }}
        >
          SHOW {resultCount} RESULTS
        </button>
      </div>
    </div>
  );
};

export default FilterSidebar;
