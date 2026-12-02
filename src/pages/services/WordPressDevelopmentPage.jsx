import React from 'react';
import ServicePageTemplate from '../../components/ServicePageTemplate';
import { servicesData } from '../../data/servicesData';

export default function WordPressDevelopmentPage({ onOpenModal }) {
  const data = servicesData['wordpress-development'];
  return <ServicePageTemplate data={data} onOpenModal={onOpenModal} />;
}
