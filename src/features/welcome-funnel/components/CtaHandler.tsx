import type { CtaType } from '../types';
import type { ReactNode } from 'react';
import { Control } from './CTAtypes/Control';
import { ControlB } from './CTAtypes/ControlB';
import { ControlC } from './CTAtypes/ControlC';

export type CtaProps = {
  type: CtaType;
};

export type CtaFunc = () => ReactNode;

export function CtaHandler({ type }: CtaProps) {
  const components: Record<CtaType, CtaFunc> = {
    control: () => <Control />,
    controlB: () => <ControlB />,
    controlC: () => <ControlC />,
  };

  const renderComponent = (ctaType: CtaType) => {
    return components[ctaType] ? components[ctaType]() : null;
  };

  return <div className="w-full flex flex-col items-center mt-6">{renderComponent(type)}</div>;
}
