'use client';

import { useState, useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import { ArrowLeft, Building, MapPin, DollarSign, Calendar, Tag, User, Save } from 'lucide-react';
import { propertyService, ownerService } from '@/services';
import type { Owner, Property } from '@/types';

interface UpdatePropertyData {
  name: string;
  address: string;
  codeInternal: string;
  year: number;
  idOwner: string;
}

export default function EditPropertyPage() {
  const params = useParams();
  const router = useRouter();
  const [owners, setOwners] = useState<Owner[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [property, setProperty] = useState<Property | null>(null);
  const [formData, setFormData] = useState<UpdatePropertyData>({
    name: '',
    address: '',
    codeInternal: '',
    year: new Date().getFullYear(),
    idOwner: '',
  });
  const [newPrice, setNewPrice] = useState<number>(0);
  const [changingPrice, setChangingPrice] = useState(false);

  useEffect(() => {
    if (params.id) {
      loadData(params.id as string);
    }
  }, [params.id]);

  const loadData = async (id: string) => {
    setLoading(true);
    try {
      const [propertyResult, ownersResult] = await Promise.all([
        propertyService.getById(id),
        ownerService.list(),
      ]);
      setProperty(propertyResult);
      setOwners(ownersResult);
      setFormData({
        name: propertyResult.name,
        address: propertyResult.address,
        codeInternal: propertyResult.codeInternal,
        year: propertyResult.year,
        idOwner: propertyResult.idOwner,
      });
      setNewPrice(propertyResult.price);
    } catch (error) {
      console.error('Error loading data:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      await propertyService.update(params.id as string, formData);
      router.push(`/properties/${params.id}`);
    } catch (error) {
      console.error('Error updating property:', error);
      alert('Error al actualizar la propiedad. Por favor intenta de nuevo.');
    } finally {
      setSaving(false);
    }
  };

  const handlePriceChange = async () => {
    if (!property || newPrice === property.price) return;
    setChangingPrice(true);
    try {
      await propertyService.changePrice(params.id as string, newPrice);
      setProperty({ ...property, price: newPrice });
      alert('¡Precio actualizado exitosamente!');
    } catch (error) {
      console.error('Error changing price:', error);
      alert('Error al actualizar el precio. Por favor intenta de nuevo.');
    } finally {
      setChangingPrice(false);
    }
  };

  const handleChange = (field: keyof UpdatePropertyData, value: string | number) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('es-CO', {
      style: 'currency',
      currency: 'COP',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(price);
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

  if (loading) {
    return (
      <div style={{ maxWidth: '768px', margin: '0 auto', padding: '32px 16px' }}>
        <div style={{ height: '400px', backgroundColor: '#f3f4f6', borderRadius: '16px' }} />
      </div>
    );
  }

  if (!property) {
    return (
      <div style={{ maxWidth: '768px', margin: '0 auto', padding: '32px 16px', textAlign: 'center' }}>
        <h1 style={{ fontSize: '24px', fontWeight: 600 }}>Propiedad no encontrada</h1>
        <Link href="/" style={{ color: '#FF385C', textDecoration: 'none' }}>Volver al inicio</Link>
      </div>
    );
  }

  return (
    <div style={{ maxWidth: '768px', margin: '0 auto', padding: '32px 16px' }}>
      <Link href={`/properties/${params.id}`} style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', color: '#6b7280', textDecoration: 'none', marginBottom: '24px' }}>
        <ArrowLeft style={{ width: '16px', height: '16px' }} />
        Volver a la propiedad
      </Link>

      <div style={{ backgroundColor: 'white', border: '1px solid #e5e7eb', borderRadius: '16px', padding: '32px', boxShadow: '0 10px 15px -3px rgba(0,0,0,0.1)', marginBottom: '24px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '32px' }}>
          <div style={{ width: '56px', height: '56px', backgroundColor: '#fff1f3', borderRadius: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <Building style={{ width: '28px', height: '28px', color: '#FF385C' }} />
          </div>
          <div>
            <h1 style={{ fontSize: '30px', fontWeight: 700, color: '#1a1a1a' }}>Editar Propiedad</h1>
            <p style={{ color: '#6b7280' }}>Actualiza los detalles de la propiedad</p>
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
                style={inputStyle}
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
                style={inputStyle}
                min="1900"
                max={new Date().getFullYear() + 5}
                required
              />
            </div>

            <div style={{ gridColumn: 'span 2' }}>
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
              href={`/properties/${params.id}`}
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
              disabled={saving}
              style={{
                flex: 1,
                padding: '12px 24px',
                backgroundColor: '#FF385C',
                color: 'white',
                border: 'none',
                borderRadius: '8px',
                fontWeight: 600,
                cursor: 'pointer',
                opacity: saving ? 0.5 : 1,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '8px',
              }}
            >
              <Save style={{ width: '18px', height: '18px' }} />
              {saving ? 'Guardando...' : 'Guardar Cambios'}
            </button>
          </div>
        </form>
      </div>

      <div style={{ backgroundColor: 'white', border: '1px solid #e5e7eb', borderRadius: '16px', padding: '32px', boxShadow: '0 10px 15px -3px rgba(0,0,0,0.1)' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '24px' }}>
          <div style={{ width: '48px', height: '48px', backgroundColor: '#fef3c7', borderRadius: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <DollarSign style={{ width: '24px', height: '24px', color: '#d97706' }} />
          </div>
          <div>
            <h2 style={{ fontSize: '20px', fontWeight: 600, color: '#1a1a1a' }}>Cambiar Precio</h2>
            <p style={{ color: '#6b7280', fontSize: '14px' }}>Precio actual: {formatPrice(property.price)}</p>
          </div>
        </div>

        <div style={{ display: 'flex', gap: '16px', alignItems: 'flex-end' }}>
          <div style={{ flex: 1 }}>
            <label style={{ display: 'block', fontSize: '14px', fontWeight: 500, color: '#374151', marginBottom: '8px' }}>
              Nuevo Precio (COP)
            </label>
            <input
              type="number"
              value={newPrice}
              onChange={(e) => setNewPrice(Number(e.target.value))}
              style={inputStyle}
              min="1"
            />
          </div>
          <button
            onClick={handlePriceChange}
            disabled={changingPrice || newPrice === property.price}
            style={{
              padding: '12px 24px',
              backgroundColor: '#d97706',
              color: 'white',
              border: 'none',
              borderRadius: '8px',
              fontWeight: 600,
              cursor: 'pointer',
              opacity: changingPrice || newPrice === property.price ? 0.5 : 1,
              whiteSpace: 'nowrap',
            }}
          >
            {changingPrice ? 'Actualizando...' : 'Actualizar Precio'}
          </button>
        </div>
        <p style={{ marginTop: '12px', fontSize: '12px', color: '#9ca3af' }}>
          Los cambios de precio se rastrean por separado y crean un historial.
        </p>
      </div>
    </div>
  );
}
