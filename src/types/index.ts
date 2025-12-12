/**
 * Represents the owner of a property.
 */
export interface Owner {
  /** Unique identifier of the owner. */
  idOwner: string;

  /** Name of the owner. */
  name: string;

  /** Owner's address. */
  address: string;

  /** Optional URL or path to the owner's photo. */
  photo?: string;

  /** Owner's birth date (ISO string). */
  birthday: string;
}

/**
 * Represents an image associated with a property.
 */
export interface PropertyImage {
  /** Unique identifier of the property image. */
  idPropertyImage: string;

  /** ID of the property the image belongs to. */
  idProperty: string;

  /** File path or URL of the image. */
  file: string;

  /** Indicates whether the image is active/enabled. */
  enabled: boolean;
}

/**
 * Represents historical data or trace associated with a property,
 * such as past sales or recorded changes.
 */
export interface PropertyTrace {
  /** Unique identifier of the trace record. */
  idPropertyTrace: string;

  /** Date of the recorded event or sale. */
  dateSale: string;

  /** Description or name of the event. */
  name: string;

  /** Transaction or event value. */
  value: number;

  /** Applicable tax value. */
  tax: number;
}

/**
 * Represents a real estate property with related metadata and nested entities.
 */
export interface Property {
  idProperty: string;
  name: string;
  address: string;
  price: number;
  codeInternal: string;
  year: number;
  idOwner: string;

  /** Optional owner information. */
  ownerName?: string;
  owner?: Owner;

  /** Optional property images. */
  images?: PropertyImage[];

  /** Optional trace history entries. */
  traces?: PropertyTrace[];
}

/**
 * Request payload for creating a property.
 */
export interface CreatePropertyRequest {
  name: string;
  address: string;
  price: number;
  codeInternal: string;
  year: number;
  idOwner: string;
}

/**
 * Request payload for creating an owner.
 */
export interface CreateOwnerRequest {
  name: string;
  address: string;
  birthday: string;
  photo?: string;
}

/**
 * Filter parameters for querying properties.
 */
export interface PropertyFilter {
  name?: string;
  address?: string;
  minPrice?: number;
  maxPrice?: number;
  minYear?: number;
  maxYear?: number;
  page?: number;
  pageSize?: number;
}

/**
 * Generic paginated result returned from API filtering endpoints.
 */
export interface PaginatedResult<T> {
  items: T[];
  page: number;
  pageSize: number;
  totalCount: number;
  totalPages: number;
  hasPreviousPage: boolean;
  hasNextPage: boolean;
}

/**
 * Represents a reservation made for a property.
 */
export interface Reservation {
  idReservation: string;
  idProperty: string;
  guestName: string;
  guestEmail: string;
  checkIn: string;
  checkOut: string;
  guests: number;
  totalPrice: number;
  status: string;
  createdAt: string;
}

/**
 * Request payload for creating a reservation.
 */
export interface CreateReservationRequest {
  guestName: string;
  guestEmail: string;
  checkIn: string;
  checkOut: string;
  guests: number;
}
