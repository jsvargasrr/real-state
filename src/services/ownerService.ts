import { api } from '@/lib/api';
import type { Owner, CreateOwnerRequest } from '@/types';

/**
 * Service responsible for interacting with the owner-related API endpoints.
 *
 * Provides operations to:
 * - List all owners
 * - Retrieve owner details
 * - Create a new owner
 * - Update existing owner information
 */
export const ownerService = {
  /**
   * Retrieves all owners registered in the system.
   *
   * @returns A list of owners.
   */
  async list(): Promise<Owner[]> {
    return api.get('/owners');
  },

  /**
   * Retrieves a single owner by ID.
   *
   * @param id - Owner identifier.
   * @returns The owner details.
   */
  async getById(id: string): Promise<Owner> {
    return api.get(`/owners/${id}`);
  },

  /**
   * Creates a new owner.
   *
   * @param data - Information required to create the owner.
   * @returns The created owner.
   */
  async create(data: CreateOwnerRequest): Promise<Owner> {
    return api.post('/owners', data);
  },

  /**
   * Updates an existing owner with partial or full changes.
   *
   * @param id - Owner identifier.
   * @param data - Fields to update.
   * @returns The updated owner.
   */
  async update(id: string, data: Partial<CreateOwnerRequest>): Promise<Owner> {
    return api.put(`/owners/${id}`, data);
  },
};
