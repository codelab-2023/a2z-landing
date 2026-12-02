import React from 'react';
import ServicePageTemplate from '../../components/ServicePageTemplate';
import { servicesData } from '../../data/servicesData';

export default function MyntraServicePage({ onOpenModal }) {
  const data = servicesData['myntra-account-management'];
  return <ServicePageTemplate data={data} onOpenModal={onOpenModal} />;
}
