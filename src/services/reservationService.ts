import { api } from '@/lib/api';
import type { Reservation, CreateReservationRequest } from '@/types';

/**
 * Service responsible for interacting with the reservation endpoints
 * of the Real Estate API.
 *
 * Provides operations to:
 * - Retrieve reservations of a property
 * - Create a new reservation
 * - Cancel an existing reservation
 */
export const reservationService = {
  /**
   * Retrieves all active reservations associated with a property.
   *
   * @param propertyId - Unique identifier of the property.
   * @returns A list of reservations.
   */
  async getByProperty(propertyId: string): Promise<Reservation[]> {
    return api.get(`/properties/${propertyId}/reservations`);
  },

  /**
   * Creates a new reservation for a property.
   *
   * @param propertyId - Unique identifier of the property.
   * @param data - Reservation payload (guest info, dates, etc.).
   * @returns The created reservation.
   */
  async create(propertyId: string, data: CreateReservationRequest): Promise<Reservation> {
    return api.post(`/properties/${propertyId}/reservations`, data);
  },

  /**
   * Cancels an existing reservation.
   *
   * @param propertyId - Unique identifier of the property.
   * @param reservationId - Unique identifier of the reservation.
   */
  async cancel(propertyId: string, reservationId: string): Promise<void> {
    return api.delete(`/properties/${propertyId}/reservations/${reservationId}`);
  },
};
