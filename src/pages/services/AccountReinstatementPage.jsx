import React from 'react';
import ServicePageTemplate from '../../components/ServicePageTemplate';
import { servicesData } from '../../data/servicesData';

export default function AccountReinstatementPage({ onOpenModal }) {
  const data = servicesData['account-reinstatement'];
  return <ServicePageTemplate data={data} onOpenModal={onOpenModal} />;
}
