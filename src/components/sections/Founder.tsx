import { Reveal } from "../Reveal";
import { User, GraduationCap } from "lucide-react";
import { SectionHeader } from "./SectionHeader";

export function Founder() {
  return (
    <section id="founder" className="relative py-24 sm:py-32 overflow-hidden bg-muted/30">
      <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
        <div className="grid gap-16 lg:grid-cols-12 items-center">
          
          <Reveal className="lg:col-span-5 lg:order-last">
            <div className="relative">
              <div className="absolute -inset-4 rounded-none bg-brand-navy/5 blur-2xl" />
              <div className="relative overflow-hidden rounded-none border border-border bg-background shadow-elegant">
                <img
                  src="/founder.jpg"
                  alt="Shiva Charan Kondra"
                  className="aspect-[4/5] h-full w-full object-cover"
                  loading="lazy"
                  width={1400}
                  height={1600}
                />
              </div>
            </div>
          </Reveal>

          <div className="lg:col-span-7">
            <SectionHeader
              eyebrow="Leadership"
              align="left"
              title={<>Shiva Charan Kondra</>}
              subtitle="Founder & Chief Executive Officer (CEO)"
            />
            <Reveal delay={0.15}>
              <div className="mt-6 space-y-5 text-base sm:text-lg text-muted-foreground leading-relaxed">
                <p>
                  Shiva Charan Kondra is the Founder and Chief Executive Officer of <strong className="font-semibold text-brand-navy">Pinaka Solutions</strong>. 
                  He brings visionary leadership to empower enterprises and bridge the gap between business needs and technological innovation.
                </p>
              </div>
            </Reveal>

            <Reveal delay={0.25}>
              <div className="mt-8 rounded-none border border-border bg-white p-6 shadow-sm flex items-start gap-4">
                <div className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-none bg-brand-navy/5 text-brand-navy">
                  <GraduationCap className="h-6 w-6" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-brand-navy">Academic Background</h3>
                  <p className="mt-2 text-sm text-muted-foreground leading-relaxed">
                    He holds a Bachelor of Business Administration (BBA) and a Master of Science (MS) in Information Technology, combining business knowledge with technical expertise to drive innovation and operational excellence.
                  </p>
                </div>
              </div>
            </Reveal>

          </div>
        </div>
      </div>
    </section>
  );
}
