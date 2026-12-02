import React from 'react';
import ServicePageTemplate from '../../components/ServicePageTemplate';
import { servicesData } from '../../data/servicesData';

export default function AmazonServicePage({ onOpenModal }) {
  const data = servicesData['amazon-account-management'];
  return <ServicePageTemplate data={data} onOpenModal={onOpenModal} />;
}
