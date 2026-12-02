import React from 'react';
import ServicePageTemplate from '../../components/ServicePageTemplate';
import { servicesData } from '../../data/servicesData';

export default function NewSellerSetupPage({ onOpenModal }) {
  const data = servicesData['new-seller-setup'];
  return <ServicePageTemplate data={data} onOpenModal={onOpenModal} />;
}
