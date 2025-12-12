'use client';

import { useState, useEffect } from 'react';
import { Search } from 'lucide-react';
import { PropertyCard } from '@/components/ui/PropertyCard';
import { FilterPanel } from '@/components/ui/FilterPanel';
import { propertyService } from '@/services';
import type { Property, PropertyFilter, PaginatedResult } from '@/types';

const heroImage = 'https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=1920&q=80';

type PriceBand = 'any' | 'under1m' | '1m-5m' | 'over5m';

const PRICE_BANDS: Record<PriceBand, { minPrice?: number; maxPrice?: number; label: string }> = {
  any: { label: 'Cualquier precio' },
  under1m: { maxPrice: 1000000, label: 'Menos de $1M' },
  '1m-5m': { minPrice: 1000000, maxPrice: 5000000, label: '$1M - $5M' },
  over5m: { minPrice: 5000000, label: 'Más de $5M' },
};

export default function HomePage() {
  const [heroSearch, setHeroSearch] = useState('');
  const [priceBand, setPriceBand] = useState<PriceBand>('any');
  const [properties, setProperties] = useState<Property[]>([]);
  const [pagination, setPagination] = useState<PaginatedResult<Property> | null>(null);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState<PropertyFilter>({ pageSize: 12 });

  useEffect(() => {
    loadProperties();
  }, [filters]);

  const loadProperties = async () => {
    setLoading(true);
    try {
      const result = await propertyService.list(filters);
      setProperties(result.items);
      setPagination(result);
    } catch (error) {
      console.error('Error loading properties:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleHeroSearch = () => {
    const priceFilters = PRICE_BANDS[priceBand];
    setFilters({
      name: heroSearch || undefined,
      minPrice: priceFilters.minPrice,
      maxPrice: priceFilters.maxPrice,
      pageSize: 12,
    });
    document.getElementById('properties-section')?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleFilterChange = (newFilters: PropertyFilter) => {
    setFilters({ ...newFilters, pageSize: 12 });
  };

  return (
    <div style={{ minHeight: '100vh', backgroundColor: 'white' }}>
      <section 
        style={{
          position: 'relative',
          minHeight: '60vh',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '16px',
          backgroundImage: `url(${heroImage})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to bottom, rgba(0,0,0,0.3), rgba(0,0,0,0.4))' }} />
        <div style={{ position: 'relative', zIndex: 10, textAlign: 'center', color: 'white', width: '100%', maxWidth: '896px', margin: '0 auto', padding: '32px 0' }}>
          <h1 style={{ fontSize: '48px', fontWeight: 700, marginBottom: '24px', textShadow: '0 2px 4px rgba(0,0,0,0.3)' }}>
            Encuentra Tu Hogar Soñado
          </h1>
          <p style={{ fontSize: '20px', color: 'rgba(255,255,255,0.9)', marginBottom: '32px', textShadow: '0 1px 2px rgba(0,0,0,0.2)' }}>
            Descubre propiedades excepcionales en las ubicaciones más deseadas
          </p>
          
          <div 
            style={{ 
              backgroundColor: 'white', 
              borderRadius: '9999px', 
              padding: '8px',
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              maxWidth: '640px',
              margin: '0 auto',
              boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.25)'
            }}
          >
            <div style={{ flex: 1, position: 'relative' }}>
              <Search style={{ position: 'absolute', left: '16px', top: '50%', transform: 'translateY(-50%)', color: '#9ca3af', width: '20px', height: '20px' }} />
              <input
                type="text"
                placeholder="¿Dónde quieres vivir?"
                value={heroSearch}
                onChange={(e) => setHeroSearch(e.target.value)}
                style={{
                  width: '100%',
                  paddingLeft: '48px',
                  paddingRight: '16px',
                  paddingTop: '16px',
                  paddingBottom: '16px',
                  borderRadius: '9999px',
                  border: 'none',
                  outline: 'none',
                  color: '#1f2937',
                  fontSize: '16px',
                  backgroundColor: 'transparent'
                }}
                onKeyDown={(e) => e.key === 'Enter' && handleHeroSearch()}
              />
            </div>
            <select 
              value={priceBand}
              onChange={(e) => setPriceBand(e.target.value as PriceBand)}
              style={{
                padding: '16px',
                borderRadius: '9999px',
                color: '#4b5563',
                outline: 'none',
                backgroundColor: '#f9fafb',
                border: 'none',
                cursor: 'pointer'
              }}
            >
              {Object.entries(PRICE_BANDS).map(([key, { label }]) => (
                <option key={key} value={key}>{label}</option>
              ))}
            </select>
            <button 
              style={{
                backgroundColor: '#FF385C',
                color: 'white',
                padding: '16px 32px',
                borderRadius: '9999px',
                fontWeight: 600,
                border: 'none',
                cursor: 'pointer',
              }}
              onClick={handleHeroSearch}
            >
              Buscar
            </button>
          </div>
        </div>
      </section>

      <section id="properties-section" style={{ maxWidth: '1280px', margin: '0 auto', padding: '48px 16px' }}>
        <FilterPanel onFilterChange={handleFilterChange} initialFilters={filters} />

        <div style={{ marginBottom: '24px' }}>
          <h2 style={{ fontSize: '24px', fontWeight: 600, color: '#1a1a1a' }}>
            {pagination?.totalCount || 0} propiedades
          </h2>
        </div>

        {loading ? (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '24px' }}>
            {[...Array(8)].map((_, i) => (
              <div key={i}>
                <div style={{ backgroundColor: '#e5e7eb', aspectRatio: '1/1', borderRadius: '16px' }} />
                <div style={{ paddingTop: '12px' }}>
                  <div style={{ height: '16px', backgroundColor: '#e5e7eb', borderRadius: '4px', width: '75%', marginBottom: '8px' }} />
                  <div style={{ height: '12px', backgroundColor: '#e5e7eb', borderRadius: '4px', width: '50%' }} />
                </div>
              </div>
            ))}
          </div>
        ) : properties.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '80px 0' }}>
            <div style={{ width: '96px', height: '96px', backgroundColor: '#f3f4f6', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 24px' }}>
              <Search style={{ width: '40px', height: '40px', color: '#9ca3af' }} />
            </div>
            <h3 style={{ fontSize: '20px', fontWeight: 600, color: '#1f2937', marginBottom: '8px' }}>
              No se encontraron propiedades
            </h3>
            <p style={{ color: '#6b7280', maxWidth: '400px', margin: '0 auto' }}>
              Intenta ajustar tus filtros o términos de búsqueda para encontrar lo que buscas.
            </p>
          </div>
        ) : (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '24px' }}>
            {properties.map((property) => (
              <PropertyCard key={property.idProperty} property={property} />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
