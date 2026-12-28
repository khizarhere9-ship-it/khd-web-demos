import React from 'react';
import { ContactSection, CtaSection, FaqSection, ProcessSection, TestimonialsSection } from './Sections2';
import {
  CollectionSection,
  FeaturesSection,
  GallerySection,
  MarqueeSection,
  ShowcaseSection,
  StatsSection,
  StorySection,
  type SectionProps,
} from './Sections';

export const SectionSwitch: React.FC<SectionProps> = (props) => {
  switch (props.section.kind) {
    case 'marquee':
      return <MarqueeSection {...props} />;
    case 'story':
      return <StorySection {...props} />;
    case 'collection':
      return <CollectionSection {...props} />;
    case 'showcase':
      return <ShowcaseSection {...props} />;
    case 'features':
      return <FeaturesSection {...props} />;
    case 'stats':
      return <StatsSection {...props} />;
    case 'gallery':
      return <GallerySection {...props} />;
    case 'testimonials':
      return <TestimonialsSection {...props} />;
    case 'process':
      return <ProcessSection {...props} />;
    case 'faq':
      return <FaqSection {...props} />;
    case 'cta':
      return <CtaSection {...props} />;
    case 'contact':
      return <ContactSection {...props} />;
    default:
      return null;
  }
};
