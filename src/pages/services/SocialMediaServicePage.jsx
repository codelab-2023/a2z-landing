import React from 'react';
import ServicePageTemplate from '../../components/ServicePageTemplate';
import { servicesData } from '../../data/servicesData';

export default function SocialMediaServicePage({ onOpenModal }) {
  const data = servicesData['social-media-management'];
  return <ServicePageTemplate data={data} onOpenModal={onOpenModal} />;
}
