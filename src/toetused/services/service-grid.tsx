import { Col, Row } from '@tedi-design-system/react/tedi';

import type { Service } from './service';
import { ServiceCard } from './service-card';

export const SERVICE_COLUMNS = { xs: 12, md: 6, xl: 4 } as const;

interface ServiceGridProps {
  services: Service[];
}

export const ServiceGrid = ({ services }: Readonly<ServiceGridProps>) => (
  <Row gutterX={4} gutterY={4}>
    {services.map((service) => (
      <Col key={service.id} {...SERVICE_COLUMNS}>
        <ServiceCard service={service} />
      </Col>
    ))}
  </Row>
);
