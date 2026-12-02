import React from 'react';
import ServicePageTemplate from '../../components/ServicePageTemplate';
import { servicesData } from '../../data/servicesData';

export default function MeeshoServicePage({ onOpenModal }) {
  const data = servicesData['meesho-account-management'];
  return <ServicePageTemplate data={data} onOpenModal={onOpenModal} />;
}
