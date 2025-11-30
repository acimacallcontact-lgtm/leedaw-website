import React from 'react';

export interface SimulationData {
  // Step 1: Project
  projectType: string;
  zipCode: string;
  
  // Step 2: Household
  housingType: 'Maison' | 'Appartement' | '';
  constructionYear: string;
  energySource: string;
  ownerStatus: 'Propriétaire' | 'Locataire' | '';
  
  // Step 3: Contact
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
}

export enum SimulationStep {
  PROJECT = 1,
  HOUSEHOLD = 2,
  CONTACT = 3,
  SUCCESS = 4
}

export interface ServiceItem {
  id: number;
  slug: string;
  title: string;
  shortDescription: string;
  icon: React.ElementType;
  // Rich content fields
  heroImage: string;
  fullDescription: string;
  benefits: string[];
  contentImage: string;
  detailsTitle: string;
  detailsText: string;
}

export interface Testimonial {
  id: number;
  name: string;
  location: string;
  rating: number;
  text: string;
}