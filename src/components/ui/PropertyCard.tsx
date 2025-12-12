'use client';

import { useState } from 'react';
import Link from 'next/link';
import { MapPin, Heart, ChevronLeft, ChevronRight } from 'lucide-react';
import type { Property } from '@/types';

interface PropertyCardProps {
  property: Property;
}

const defaultImages = [
  'https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=800&q=80',
  'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800&q=80',
  'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&q=80',
];

export function PropertyCard({ property }: PropertyCardProps) {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [isLiked, setIsLiked] = useState(false);
  const [isHovered, setIsHovered] = useState(false);

  const images = property.images && property.images.length > 0
    ? property.images.filter(img => img.enabled).map(img => img.file)
    : [defaultImages[Math.abs(property.idProperty.charCodeAt(0)) % defaultImages.length]];

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('es-CO', {
      style: 'currency',
      currency: 'COP',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(price);
  };

  return (
    <Link href={`/properties/${property.idProperty}`} style={{ textDecoration: 'none', color: 'inherit' }}>
      <div 
        style={{ cursor: 'pointer' }}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        <div style={{ position: 'relative', overflow: 'hidden', borderRadius: '16px', aspectRatio: '1/1' }}>
          <img
            src={images[currentImageIndex]}
            alt={property.name}
            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
          />
          
          <button
            onClick={(e) => { e.preventDefault(); setIsLiked(!isLiked); }}
            style={{ position: 'absolute', top: '12px', right: '12px', padding: '8px', background: 'none', border: 'none', cursor: 'pointer' }}
          >
            <Heart 
              style={{
                width: '24px',
                height: '24px',
                fill: isLiked ? '#FF385C' : 'rgba(0,0,0,0.3)',
                color: isLiked ? '#FF385C' : 'white',
              }} 
            />
          </button>

          {images.length > 1 && isHovered && (
            <>
              <button
                onClick={(e) => { e.preventDefault(); setCurrentImageIndex((prev) => (prev - 1 + images.length) % images.length); }}
                style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', width: '32px', height: '32px', backgroundColor: 'white', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', border: 'none', cursor: 'pointer', boxShadow: '0 2px 8px rgba(0,0,0,0.15)' }}
              >
                <ChevronLeft style={{ width: '20px', height: '20px' }} />
              </button>
              <button
                onClick={(e) => { e.preventDefault(); setCurrentImageIndex((prev) => (prev + 1) % images.length); }}
                style={{ position: 'absolute', right: '12px', top: '50%', transform: 'translateY(-50%)', width: '32px', height: '32px', backgroundColor: 'white', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', border: 'none', cursor: 'pointer', boxShadow: '0 2px 8px rgba(0,0,0,0.15)' }}
              >
                <ChevronRight style={{ width: '20px', height: '20px' }} />
              </button>
            </>
          )}

          {images.length > 1 && (
            <div style={{ position: 'absolute', bottom: '12px', left: '50%', transform: 'translateX(-50%)', display: 'flex', gap: '6px' }}>
              {images.slice(0, 5).map((_, index) => (
                <div
                  key={index}
                  style={{
                    width: index === currentImageIndex ? '8px' : '6px',
                    height: '6px',
                    borderRadius: '50%',
                    backgroundColor: index === currentImageIndex ? 'white' : 'rgba(255,255,255,0.6)',
                  }}
                />
              ))}
            </div>
          )}
        </div>
        
        <div style={{ paddingTop: '12px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '8px' }}>
            <h3 style={{ fontWeight: 600, color: '#1a1a1a', margin: 0, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
              {property.name}
            </h3>
            <span style={{ fontSize: '14px', color: '#6b7280', whiteSpace: 'nowrap' }}>
              {property.year}
            </span>
          </div>
          
          <div style={{ display: 'flex', alignItems: 'center', gap: '4px', color: '#6b7280', marginTop: '4px' }}>
            <MapPin style={{ width: '14px', height: '14px', flexShrink: 0 }} />
            <span style={{ fontSize: '14px', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{property.address}</span>
          </div>

          <p style={{ marginTop: '8px', margin: 0 }}>
            <span style={{ fontWeight: 600, color: '#1a1a1a' }}>{formatPrice(property.price)}</span>
          </p>
        </div>
      </div>
    </Link>
  );
}
