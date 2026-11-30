import React, { Suspense } from "react";
import dynamic from "next/dynamic";
import { GetStaticProps } from 'next';
import { fetchAbout, AboutContent, fetchSlider, SliderItem, fetchWhatWeDo, WhatWeDoContent, fetchProjectsSSR, Project } from '@/lib/api';
import SEO from '@/components/SEO';
import { SITE_DESCRIPTION, SITE_NAME, SITE_URL } from '@/lib/site-config';

const AnimatedAbout = dynamic(() => import("@/components/AnimatedAbout"), {
});

interface AboutPageProps {
  aboutContent: AboutContent;
  sliderItems: SliderItem[];
  whatWeDoContent: WhatWeDoContent;
  projects: Project[];
}

export default function AboutPage({ aboutContent, sliderItems, whatWeDoContent, projects }: AboutPageProps) {
  // Schema for about page
  const schema = {
    "@context": "https://schema.org",
    "@type": "AboutPage",
    "name": `${SITE_NAME} | About`,
    "description": aboutContent?.main_text || aboutContent?.description || SITE_DESCRIPTION,
    "url": `${SITE_URL}/about`,
    "mainEntity": {
      "@type": "Person",
      "name": SITE_NAME,
      "url": `${SITE_URL}/about`,
      "description": aboutContent?.main_text || aboutContent?.description || SITE_DESCRIPTION,
      "hasOfferCatalog": {
        "@type": "OfferCatalog",
        "name": "Services",
        "itemListElement": [
          {
            "@type": "Offer",
            "itemOffered": {
              "@type": "Service",
              "name": "Brand Strategy",
              "description": "Brand audit, research, positioning, and tone of voice development"
            }
          },
          {
            "@type": "Offer",
            "itemOffered": {
              "@type": "Service",
              "name": "Digital Design",
              "description": "UI/UX design, web design, brand identity, and illustration"
            }
          },
          {
            "@type": "Offer",
            "itemOffered": {
              "@type": "Service",
              "name": "Development",
              "description": "Frontend and backend development, e-commerce, and CMS integration"
            }
          }
        ]
      }
    }
  };

  return (
    <>
      <SEO 
        title="Faruk Yılmaz | About"
        description={aboutContent?.main_text || aboutContent?.description || SITE_DESCRIPTION}
        image={aboutContent?.image_path ? `https://lsxafginsylkeuyzuiau.supabase.co/storage/v1/object/public/uploads/${aboutContent.image_path}` : "https://farukyilmaz.com/images/about-og.jpg"}
        schema={schema}
      />
      <AnimatedAbout initialContent={aboutContent} sliderItems={sliderItems} whatWeDoContent={whatWeDoContent} initialProjects={projects} />
    </>
  );
}

export const getStaticProps: GetStaticProps = async () => {
  try {
    const [aboutContent, sliderItems, whatWeDoContent, projects] = await Promise.all([
      fetchAbout(),
      fetchSlider(),
      fetchWhatWeDo(),
      fetchProjectsSSR()
    ]);
    

    
    return {
      props: {
        aboutContent,
        sliderItems,
        whatWeDoContent,
        projects
      },
      revalidate: 300 // 5 dakikada bir yenile (daha uzun cache)
    };
  } catch (error) {
    console.error('About static props error:', error);
    return {
      props: {
        aboutContent: {
          id: '',
          title: "About",
          subtitle: "Design led by clarity, discipline and intention.",
          description: "I approach design with discipline and intention.",
          image_path: "",
          created_at: new Date().toISOString(),
          updated_at: new Date().toISOString()
        },
        sliderItems: [],
        whatWeDoContent: {
          id: '',
          title: "What I Focus On",
          subtitle: "A focused practice of strategy, identity and visual communication.",
          service_1_title: "Brand Strategy",
          service_1_items: "Brand Audit\nResearch\nAudience\nCompetitive Analysis\nPositioning\nTone of Voice\nSocial Media",
          service_2_title: "Digital Design",
          service_2_items: "UI/UX Design\nWeb Design\nMobile Design\nBrand Identity\nPrint Design\nPackaging\nIllustration",
          service_3_title: "Development",
          service_3_items: "Frontend Development\nBackend Development\nE-commerce\nCMS Integration\nAPI Development\nPerformance Optimization\nMaintenance",
          created_at: new Date().toISOString(),
          updated_at: new Date().toISOString()
        }
      },
      revalidate: 60
    };
  }
};

