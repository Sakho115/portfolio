import React from 'react';
import { useIntroController } from '@/shared/intro/IntroController';
import { SkeletonWorldLayout } from './SkeletonWorldLayout';

export const SkeletonWorldSection: React.FC = () => {
  const { backToWorldSelection } = useIntroController();
  return <SkeletonWorldLayout onBackToWorlds={backToWorldSelection} />;
};

export default SkeletonWorldSection;
