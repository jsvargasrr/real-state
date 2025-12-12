'use client';

import { useState } from 'react';
import { Home, Building, Waves, Mountain, Trees, SlidersHorizontal } from 'lucide-react';
import type { PropertyFilter } from '@/types';

interface FilterPanelProps {
  onFilterChange: (filters: PropertyFilter) => void;
  initialFilters?: PropertyFilter;
}

const categories = [
  { id: 'all', label: 'Todas', icon: Home },
  { id: 'penthouse', label: 'Penthouse', icon: Building },
  { id: 'mansion', label: 'Mansiones', icon: Building },
  { id: 'beachfront', label: 'Frente al Mar', icon: Waves },
  { id: 'mountain', label: 'Montaña', icon: Mountain },
  { id: 'countryside', label: 'Campo', icon: Trees },
];

export function FilterPanel({ onFilterChange, initialFilters }: FilterPanelProps) {
  const [activeCategory, setActiveCategory] = useState('all');
  const [showFilters, setShowFilters] = useState(false);
  const [priceRange, setPriceRange] = useState({
    min: initialFilters?.minPrice || '',
    max: initialFilters?.maxPrice || '',
  });

  const handleCategoryClick = (categoryId: string) => {
    setActiveCategory(categoryId);
    if (categoryId === 'all') {
      onFilterChange({});
    } else {
      onFilterChange({ name: categoryId });
    }
  };

  const handleApplyFilters = () => {
    onFilterChange({
      minPrice: priceRange.min ? Number(priceRange.min) : undefined,
      maxPrice: priceRange.max ? Number(priceRange.max) : undefined,
    });
    setShowFilters(false);
  };

  return (
    <div style={{ marginBottom: '24px' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '16px', overflowX: 'auto', paddingBottom: '8px' }}>
        {categories.map((category) => {
          const Icon = category.icon;
          return (
            <button
              key={category.id}
              onClick={() => handleCategoryClick(category.id)}
              style={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: '8px',
                padding: '12px 16px',
                border: 'none',
                background: 'none',
                cursor: 'pointer',
                opacity: activeCategory === category.id ? 1 : 0.7,
                borderBottom: activeCategory === category.id ? '2px solid #1a1a1a' : '2px solid transparent',
                transition: 'all 0.2s',
                whiteSpace: 'nowrap',
              }}
            >
              <Icon style={{ width: '24px', height: '24px', color: '#4b5563' }} />
              <span style={{ fontSize: '12px', color: '#4b5563', fontWeight: activeCategory === category.id ? 600 : 400 }}>
                {category.label}
              </span>
            </button>
          );
        })}

        <button
          onClick={() => setShowFilters(!showFilters)}
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            padding: '12px 16px',
            border: '1px solid #e5e7eb',
            borderRadius: '12px',
            backgroundColor: 'white',
            cursor: 'pointer',
            marginLeft: 'auto',
          }}
        >
          <SlidersHorizontal style={{ width: '16px', height: '16px' }} />
          <span style={{ fontSize: '14px', fontWeight: 500 }}>Filtros</span>
        </button>
      </div>

      {showFilters && (
        <div style={{ 
          marginTop: '16px', 
          padding: '24px', 
          backgroundColor: 'white', 
          border: '1px solid #e5e7eb', 
          borderRadius: '16px',
          display: 'flex',
          gap: '16px',
          alignItems: 'flex-end'
        }}>
          <div style={{ flex: 1 }}>
            <label style={{ display: 'block', fontSize: '14px', fontWeight: 500, marginBottom: '8px' }}>Precio Mínimo</label>
            <input
              type="number"
              value={priceRange.min}
              onChange={(e) => setPriceRange(prev => ({ ...prev, min: e.target.value }))}
              placeholder="$0"
              style={{
                width: '100%',
                padding: '12px 16px',
                border: '2px solid #e5e7eb',
                borderRadius: '12px',
                fontSize: '16px',
                outline: 'none',
              }}
            />
          </div>
          <div style={{ flex: 1 }}>
            <label style={{ display: 'block', fontSize: '14px', fontWeight: 500, marginBottom: '8px' }}>Precio Máximo</label>
            <input
              type="number"
              value={priceRange.max}
              onChange={(e) => setPriceRange(prev => ({ ...prev, max: e.target.value }))}
              placeholder="$10.000.000"
              style={{
                width: '100%',
                padding: '12px 16px',
                border: '2px solid #e5e7eb',
                borderRadius: '12px',
                fontSize: '16px',
                outline: 'none',
              }}
            />
          </div>
          <button
            onClick={handleApplyFilters}
            style={{
              padding: '12px 24px',
              backgroundColor: '#FF385C',
              color: 'white',
              border: 'none',
              borderRadius: '12px',
              fontWeight: 600,
              cursor: 'pointer',
            }}
          >
            Aplicar
          </button>
        </div>
      )}
    </div>
  );
}
