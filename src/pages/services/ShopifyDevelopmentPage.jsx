import React from 'react';
import ServicePageTemplate from '../../components/ServicePageTemplate';
import { servicesData } from '../../data/servicesData';

export default function ShopifyDevelopmentPage({ onOpenModal }) {
  const data = servicesData['shopify-development'];
  return <ServicePageTemplate data={data} onOpenModal={onOpenModal} />;
}
