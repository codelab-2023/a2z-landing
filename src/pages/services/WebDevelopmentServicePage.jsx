import React from 'react';
import ServicePageTemplate from '../../components/ServicePageTemplate';
import { servicesData } from '../../data/servicesData';

export default function WebDevelopmentServicePage({ onOpenModal }) {
  const data = servicesData['website-development'];
  return <ServicePageTemplate data={data} onOpenModal={onOpenModal} />;
}
