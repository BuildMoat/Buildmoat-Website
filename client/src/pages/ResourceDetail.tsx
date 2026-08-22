import { useState } from "react";
import { Link, useParams } from "wouter";
import { ArrowLeft, ArrowRight, Download, CheckCircle } from "lucide-react";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import SEO from "@/components/SEO";
import DownloadGateModal from "@/components/DownloadGateModal";
import { RESOURCE_DEFINITIONS, getResourceDefinition, type ResourceSection } from "@shared/resourceContent";

function Section({ section }: { section: ResourceSection }) {
  return (
    <section className="mb-12">
      <h2 className="text-2xl md:text-3xl font-bold tracking-tight mb-5">{section.heading}</h2>
      {section.paragraphs?.map((paragraph, index) => (
        <p key={index} className="text-lg text-muted-foreground leading-relaxed mb-5">{paragraph}</p>
      ))}
      {section.bullets && (
        <ul className="space-y-3 text-lg text-muted-foreground leading-relaxed list-disc pl-6">
          {section.bullets.map((bullet, index) => <li key={index}>{bullet}</li>)}
        </ul>
      )}
      {section.numbered && (
        <ol className="space-y-4 text-lg text-muted-foreground leading-relaxed list-decimal pl-6">
          {section.numbered.map((item, index) => <li key={index}>{item}</li>)}
        </ol>
      )}
      {section.table && (
        <div className="overflow-x-auto border border-foreground/10">
          <table className="w-full min-w-[680px] text-left text-sm">
            <thead className="bg-muted/50">
              <tr>
                {section.table.headers.map((header) => <th key={header} className="p-4 font-semibold align-top">{header}</th>)}
              </tr>
            </thead>
            <tbody>
              {section.table.rows.map((row, rowIndex) => (
                <tr key={rowIndex} className="border-t border-foreground/10">
                  {row.map((cell, cellIndex) => <td key={cellIndex} className="p-4 text-muted-foreground align-top leading-relaxed">{cell}</td>)}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}

export default function ResourceDetail() {
  const { id } = useParams<{ id: string }>();
  const resource = getResourceDefinition(id || "");
  const [modalOpen, setModalOpen] = useState(false);

  if (!resource) {
    return (
      <div className="min-h-screen bg-background">
        <Navigation />
        <main className="max-w-3xl mx-auto px-8 py-32">
          <h1 className="text-4xl font-bold mb-4">Resource not found</h1>
          <Link href="/resources"><span className="underline cursor-pointer">Return to Resources</span></Link>
        </main>
        <Footer />
      </div>
    );
  }

  const ctaSection = resource.sections[resource.sections.length - 1];
  const contentSections = resource.sections.slice(0, -1);

  return (
    <div className="min-h-screen bg-background">
      <SEO title={resource.metaTitle} description={resource.metaDescription} canonical={resource.path} />
      <Navigation />
      <DownloadGateModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        resourceTitle={resource.title}
        resourceId={resource.id}
      />

      <main>
        <section className="bg-foreground text-background px-8 md:px-16 lg:px-20 py-24 md:py-32">
          <div className="max-w-4xl mx-auto">
            <Link href="/resources">
              <span className="inline-flex items-center text-sm text-background/60 hover:text-background mb-16 cursor-pointer transition-colors">
                <ArrowLeft className="mr-2 w-4 h-4" /> Back to Resources
              </span>
            </Link>
            <p className="text-sm font-medium tracking-[0.2em] text-background/60 mb-6 uppercase">{resource.type}</p>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-[1.08] tracking-tight mb-6">{resource.title}</h1>
            <p className="text-xl md:text-2xl text-background/75 leading-relaxed max-w-3xl mb-8">{resource.subtitle}</p>
            <div className="flex flex-wrap gap-3 text-sm text-background/60">
              <span>{resource.duration}</span>
              <span aria-hidden="true">·</span>
              <span>BuildMoat executive resource</span>
            </div>
          </div>
        </section>

        <div className="max-w-3xl mx-auto px-8 py-20">
          <div className="flex flex-col sm:flex-row gap-3 mb-16">
            <button onClick={() => setModalOpen(true)} className="inline-flex items-center justify-center gap-2 bg-foreground text-background font-medium px-6 py-3 hover-elevate">
              <Download className="w-4 h-4" /> Download the PDF
            </button>
            <Link href="/smf-diagnostic">
              <span className="inline-flex items-center justify-center gap-2 border border-foreground/30 px-6 py-3 font-medium hover-elevate cursor-pointer">
                Take the SMF Accountability Diagnostic <ArrowRight className="w-4 h-4" />
              </span>
            </Link>
          </div>

          <article>
            {contentSections.map((section, index) => <Section key={index} section={section} />)}
          </article>

          <section className="bg-muted/40 border border-foreground/10 p-8 md:p-10 mt-16">
            <h2 className="text-2xl font-bold mb-4">{ctaSection.heading}</h2>
            {ctaSection.paragraphs?.map((paragraph, index) => (
              <p key={index} className="text-muted-foreground leading-relaxed mb-6">{paragraph}</p>
            ))}
            <div className="flex flex-col sm:flex-row gap-3">
              <Link href="/smf-diagnostic">
                <span className="inline-flex items-center gap-2 bg-foreground text-background font-medium px-5 py-3 cursor-pointer hover-elevate">
                  Take the SMF Accountability Diagnostic <ArrowRight className="w-4 h-4" />
                </span>
              </Link>
              <Link href="/contact">
                <span className="inline-flex items-center gap-2 border border-foreground/30 font-medium px-5 py-3 cursor-pointer hover-elevate">
                  Request a confidential conversation <ArrowRight className="w-4 h-4" />
                </span>
              </Link>
            </div>
          </section>

          <div className="border-t border-foreground/10 mt-16 pt-8">
            <p className="text-sm text-muted-foreground leading-relaxed">
              This resource provides practical governance guidance for discussion and planning. It is not legal advice, an audit, regulatory certification, a compliance score or a substitute for your firm’s own legal, regulatory, risk and governance decisions.
            </p>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}

export function resourcePaths() {
  return RESOURCE_DEFINITIONS.map((resource) => resource.path);
}