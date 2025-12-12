'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { ArrowLeft, Building, MapPin, DollarSign, Calendar, Tag, User } from 'lucide-react';
import { propertyService, ownerService } from '@/services';
import type { Owner, CreatePropertyRequest } from '@/types';

export default function CreatePropertyPage() {
  const router = useRouter();
  const [owners, setOwners] = useState<Owner[]>([]);
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState<CreatePropertyRequest>({
    name: '',
    address: '',
    price: 0,
    codeInternal: '',
    year: new Date().getFullYear(),
    idOwner: '',
  });

  useEffect(() => {
    loadOwners();
  }, []);

  const loadOwners = async () => {
    try {
      const result = await ownerService.list();
      setOwners(result);
      if (result.length > 0) {
        setFormData(prev => ({ ...prev, idOwner: result[0].idOwner }));
      }
    } catch (error) {
      console.error('Error loading owners:', error);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const property = await propertyService.create(formData);
      router.push(`/properties/${property.idProperty}`);
    } catch (error) {
      console.error('Error creating property:', error);
      alert('Error al crear la propiedad. Por favor verifica todos los campos e intenta de nuevo.');
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (field: keyof CreatePropertyRequest, value: string | number) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const inputStyle = {
    width: '100%',
    padding: '12px 16px',
    border: '2px solid #e5e7eb',
    borderRadius: '12px',
    fontSize: '16px',
    outline: 'none',
    backgroundColor: 'white',
  };

  return (
    <div style={{ maxWidth: '768px', margin: '0 auto', padding: '32px 16px' }}>
      <Link href="/" style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', color: '#6b7280', textDecoration: 'none', marginBottom: '24px' }}>
        <ArrowLeft style={{ width: '16px', height: '16px' }} />
        Volver a propiedades
      </Link>

      <div style={{ backgroundColor: 'white', border: '1px solid #e5e7eb', borderRadius: '16px', padding: '32px', boxShadow: '0 10px 15px -3px rgba(0,0,0,0.1)' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '32px' }}>
          <div style={{ width: '56px', height: '56px', backgroundColor: '#fff1f3', borderRadius: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <Building style={{ width: '28px', height: '28px', color: '#FF385C' }} />
          </div>
          <div>
            <h1 style={{ fontSize: '30px', fontWeight: 700, color: '#1a1a1a' }}>Nueva Propiedad</h1>
            <p style={{ color: '#6b7280' }}>Agrega una nueva propiedad a tu portafolio</p>
          </div>
        </div>

        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '24px' }}>
            <div style={{ gridColumn: 'span 2' }}>
              <label style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '14px', fontWeight: 500, color: '#374151', marginBottom: '8px' }}>
                <Building style={{ width: '16px', height: '16px' }} />
                Nombre de la Propiedad
              </label>
              <input
                type="text"
                value={formData.name}
                onChange={(e) => handleChange('name', e.target.value)}
                placeholder="Ej: Villa de Lujo Frente al Mar"
                style={inputStyle}
                required
              />
            </div>

            <div style={{ gridColumn: 'span 2' }}>
              <label style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '14px', fontWeight: 500, color: '#374151', marginBottom: '8px' }}>
                <MapPin style={{ width: '16px', height: '16px' }} />
                Dirección
              </label>
              <input
                type="text"
                value={formData.address}
                onChange={(e) => handleChange('address', e.target.value)}
                placeholder="Ej: Carrera 7 #82-35, Bogotá"
                style={inputStyle}
                required
              />
            </div>

            <div>
              <label style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '14px', fontWeight: 500, color: '#374151', marginBottom: '8px' }}>
                <DollarSign style={{ width: '16px', height: '16px' }} />
                Precio (COP)
              </label>
              <input
                type="number"
                value={formData.price || ''}
                onChange={(e) => handleChange('price', Number(e.target.value))}
                placeholder="Ej: 5000000"
                style={inputStyle}
                min="1"
                required
              />
            </div>

            <div>
              <label style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '14px', fontWeight: 500, color: '#374151', marginBottom: '8px' }}>
                <Tag style={{ width: '16px', height: '16px' }} />
                Código Interno
              </label>
              <input
                type="text"
                value={formData.codeInternal}
                onChange={(e) => handleChange('codeInternal', e.target.value.toUpperCase())}
                placeholder="Ej: BOG-CHICO-001"
                style={inputStyle}
                required
              />
            </div>

            <div>
              <label style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '14px', fontWeight: 500, color: '#374151', marginBottom: '8px' }}>
                <Calendar style={{ width: '16px', height: '16px' }} />
                Año de Construcción
              </label>
              <input
                type="number"
                value={formData.year}
                onChange={(e) => handleChange('year', Number(e.target.value))}
                placeholder="Ej: 2023"
                style={inputStyle}
                min="1900"
                max={new Date().getFullYear() + 5}
                required
              />
            </div>

            <div>
              <label style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '14px', fontWeight: 500, color: '#374151', marginBottom: '8px' }}>
                <User style={{ width: '16px', height: '16px' }} />
                Propietario
              </label>
              <select
                value={formData.idOwner}
                onChange={(e) => handleChange('idOwner', e.target.value)}
                style={inputStyle}
                required
              >
                <option value="">Selecciona un propietario</option>
                {owners.map((owner) => (
                  <option key={owner.idOwner} value={owner.idOwner}>
                    {owner.name}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div style={{ paddingTop: '24px', borderTop: '1px solid #f3f4f6', display: 'flex', gap: '16px' }}>
            <Link
              href="/"
              style={{
                flex: 1,
                padding: '12px 24px',
                border: '1px solid #e5e7eb',
                borderRadius: '8px',
                textAlign: 'center',
                fontWeight: 500,
                textDecoration: 'none',
                color: '#1a1a1a',
                backgroundColor: 'white',
              }}
            >
              Cancelar
            </Link>
            <button
              type="submit"
              disabled={loading}
              style={{
                flex: 1,
                padding: '12px 24px',
                backgroundColor: '#FF385C',
                color: 'white',
                border: 'none',
                borderRadius: '8px',
                fontWeight: 600,
                cursor: 'pointer',
                opacity: loading ? 0.5 : 1,
              }}
            >
              {loading ? 'Creando...' : 'Crear Propiedad'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
