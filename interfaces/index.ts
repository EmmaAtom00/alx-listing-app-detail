import React, { ReactNode } from "react";

// interfaces.ts - Keep your interfaces in this file
export interface User {
  id: string;
  username: string;
  email: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface Listing {
  id: string;
  title: string;
  description: string;
  price: number;
  location: string;
  ownerId: string;
  createdAt: Date;
  updatedAt: Date;
  isActive: boolean;
}

export interface Category {
  id: string;
  name: string;
  description?: string;
}

export interface Review {
  id: string;
  listingId: string;
  userId: string;
  rating: number;
  comment: string;
  createdAt: Date;
}

// Interface for the address object
interface Address {
  state: string;
  city: string;
  country: string;
}

// Interface for the offers object
interface Offers {
  bed: string;
  shower: string;
  occupants: string;
}

// Main interface for a property
export interface PropertyProps {
  description: string;
  name: string;
  address: Address;
  rating: number;
  category: string[];
  price: number;
  offers: Offers;
  image: string;
  discount: string; // empty string if no discount
}
