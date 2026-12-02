import React from 'react';
import ServicePageTemplate from '../../components/ServicePageTemplate';
import { servicesData } from '../../data/servicesData';

export default function AmazonBrandStorePage({ onOpenModal }) {
  const data = servicesData['amazon-brand-store'];
  return <ServicePageTemplate data={data} onOpenModal={onOpenModal} />;
}
