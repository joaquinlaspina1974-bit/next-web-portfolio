import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { DemoLanding } from "@/components/demo/DemoLanding";
import { demoSites, getDemoSite } from "@/data/demoSites";

type PageProps = {
  params: Promise<{
    slug: string;
  }>;
};

export function generateStaticParams() {
  return demoSites.map((site) => ({
    slug: site.slug,
  }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const site = getDemoSite(slug);

  if (!site) {
    return {};
  }

  if (site.slug === "luma-skin") {
    return {
      title: "Luma Skin | Estetica facial premium y evaluacion personalizada",
      description:
        "Landing premium para un centro de estetica facial con diagnostico, tratamientos por necesidad de piel y solicitud de evaluacion.",
      openGraph: {
        title: "Luma Skin | Estetica facial premium y evaluacion personalizada",
        description:
          "Landing premium para un centro de estetica facial con diagnostico, tratamientos por necesidad de piel y solicitud de evaluacion.",
        images: [
          {
            url: site.image,
            alt: site.imageAlt,
          },
        ],
      },
    };
  }

  return {
    title: `${site.name} | ${site.category}`,
    description: site.shortDescription,
    openGraph: {
      title: site.name,
      description: site.shortDescription,
      images: [
        {
          url: site.image,
          alt: site.imageAlt,
        },
      ],
    },
  };
}

export default async function DemoPage({ params }: PageProps) {
  const { slug } = await params;
  const site = getDemoSite(slug);

  if (!site) {
    notFound();
  }

  return <DemoLanding site={site} />;
}
