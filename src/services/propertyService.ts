import { api } from '@/lib/api';
import type { Property, PropertyFilter, PaginatedResult, CreatePropertyRequest } from '@/types';

/**
 * Service responsible for interacting with the property-related API endpoints.
 *
 * Provides operations for:
 * - Listing properties with filters and pagination
 * - Retrieving property details
 * - Creating and updating properties
 * - Changing property price
 * - Adding property images
 */
export const propertyService = {
  /**
   * Retrieves a paginated and filtered list of properties.
   *
   * @param filters - Optional filtering and pagination parameters.
   * @returns A paginated result containing the matching properties.
   */
  async list(filters?: PropertyFilter): Promise<PaginatedResult<Property>> {
    const params = new URLSearchParams();

    if (filters) {
      Object.entries(filters).forEach(([key, value]) => {
        if (value !== undefined && value !== null && value !== '') {
          params.append(key, String(value));
        }
      });
    }

    const queryString = params.toString();
    return api.get(`/properties${queryString ? `?${queryString}` : ''}`);
  },

  /**
   * Retrieves the details of a specific property by ID.
   *
   * @param id - Property identifier.
   */
  async getById(id: string): Promise<Property> {
    return api.get(`/properties/${id}`);
  },

  /**
   * Creates a new property.
   *
   * @param data - The information required to create the property.
   */
  async create(data: CreatePropertyRequest): Promise<Property> {
    return api.post('/properties', data);
  },

  /**
   * Updates a property with partial or full changes.
   *
   * @param id - Property identifier.
   * @param data - Fields to update.
   */
  async update(id: string, data: Partial<CreatePropertyRequest>): Promise<Property> {
    return api.put(`/properties/${id}`, data);
  },

  /**
   * Updates the price of a property.
   *
   * @param id - Property identifier.
   * @param newPrice - New price value.
   */
  async changePrice(id: string, newPrice: number): Promise<void> {
    return api.post(`/properties/${id}/price`, { newPrice });
  },

  /**
   * Adds an image to a property.
   *
   * @param id - Property identifier.
   * @param imageUrl - Image URL or path.
   */
  async addImage(id: string, imageUrl: string): Promise<void> {
    return api.post(`/properties/${id}/images`, { file: imageUrl });
  },
};
