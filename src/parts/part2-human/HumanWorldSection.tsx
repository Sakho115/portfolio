import React from 'react';
import { useIntroController } from '@/shared/intro/IntroController';
import { HumanWorldLayout } from './HumanWorldLayout';

export const HumanWorldSection: React.FC = () => {
  const { backToWorldSelection } = useIntroController();
  return <HumanWorldLayout onBackToWorlds={backToWorldSelection} />;
};

export default HumanWorldSection;
