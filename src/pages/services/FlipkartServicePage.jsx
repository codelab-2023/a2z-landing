import React from 'react';
import ServicePageTemplate from '../../components/ServicePageTemplate';
import { servicesData } from '../../data/servicesData';

export default function FlipkartServicePage({ onOpenModal }) {
  const data = servicesData['flipkart-account-management'];
  return <ServicePageTemplate data={data} onOpenModal={onOpenModal} />;
}
