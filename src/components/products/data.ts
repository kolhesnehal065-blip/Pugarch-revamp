import type { PrototypeKey } from '../../data/pugarchData';
import type { Quad } from '../journey/design';

export interface Product {
  key: PrototypeKey;
  title: [string, string];
  tagline: string;
  /** Description and features as already published in the PugArch site. */
  description: string;
  features: string[];
  icon: 'pin' | 'boxes' | 'people' | 'tree';
  /** Card corners in reference pixels (1672 x 941). */
  card: Quad;
  /** Centre of the 3D island's top surface, in reference pixels. */
  island: [number, number];
}

export const PRODUCTS: Product[] = [
  {
    key: 'fsm',
    title: ['Field Management', 'Solution'],
    tagline: 'Go Further. Work Smarter.',
    description: 'Perfect for sales, service, and inspection teams needing real-time coordination and tracking.',
    features: ['Attendance with face recognition', 'Route planning & mapping', 'Tour & marketing activity logging',
      'Expense claim submission', 'Custom data collection forms', 'SOS emergency alerts', 'Offline mode functionality'],
    icon: 'pin',
    card: [[184, 142], [466, 180], [465, 335], [183, 306]],
    island: [480, 420],
  },
  {
    key: 'facility',
    title: ['Facility Management', 'Solution'],
    tagline: 'Manage More. Effortlessly.',
    description: 'Manage workforce, assets, and maintenance schedules with one smart system.',
    features: ['Real-time workforce tracking', 'Asset & inventory management', 'Maintenance scheduling & alerts',
      'Incident reporting & tracking', 'Compliance & vendor management', 'Multi-location dashboards'],
    icon: 'boxes',
    card: [[1198, 206], [1482, 176], [1483, 345], [1199, 362]],
    island: [1167, 445],
  },
  {
    key: 'ems',
    title: ['Employee Management', 'Solution'],
    tagline: 'Empower Your Workforce.',
    description: 'A complete workforce platform to manage attendance, schedules, performance, and documentation with ease.',
    features: ['Face recognition attendance tracking', 'GPS-based check-in/out', 'Field visit scheduling & tracking',
      'Payroll integration', 'Shift & roster management', 'Performance & appraisal modules',
      'Employee self-service portal', 'Document repository'],
    icon: 'people',
    card: [[152, 505], [450, 528], [447, 692], [151, 682]],
    island: [578, 668],
  },
  {
    key: 'forest',
    title: ['Forest Management', 'Solution'],
    tagline: 'Conserve Today. Sustain Tomorrow.',
    description: 'A dedicated platform for forest departments to manage operations, safety, and environmental monitoring.',
    features: ['Beat-wise attendance with face recognition', 'Beat inspection logs', 'Wildlife monitoring',
      'KML-based territory mapping', 'Foot patrolling logs', 'Incident reporting with photo/video proof',
      'Offline sync-enabled dashboard'],
    icon: 'tree',
    card: [[1282, 534], [1565, 506], [1567, 672], [1283, 686]],
    island: [1105, 690],
  },
];
