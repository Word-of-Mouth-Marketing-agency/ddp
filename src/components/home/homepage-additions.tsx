import {
  Handshake,
  Radar,
  ReceiptText,
  ShieldCheck,
  UserCheck,
  Waypoints,
  type LucideIcon,
} from 'lucide-react';
import { ProcessTimeline } from './process-timeline';

// Order matches the pillars in `content`.
const pillarIcons: readonly LucideIcon[] = [
  Handshake,
  ReceiptText,
  ShieldCheck,
  UserCheck,
  Waypoints,
  Radar,
];
import './homepage-additions.css';

const content = {
  en: {
    whyEyebrow: 'Why DDP Egypt',
    whyTitle: 'Why Leading Businesses Choose DDP Egypt',
    pillars: [
      {
        title: 'One Partner, Total Accountability',
        text: 'A single point of contact owns your shipment from pickup to final delivery. No hand-offs, no finger-pointing.',
      },
      {
        title: 'Landed-Cost Certainty',
        text: 'Freight, clearance, duties and taxes quoted upfront in one all-inclusive price, so you can plan, price and sell with confidence.',
      },
      {
        title: 'Customs Mastery',
        text: 'Specialists in Egyptian customs procedures, including Advance Cargo Information (ACI) and the Nafeza platform, keeping your cargo compliant and moving.',
      },
      {
        title: 'Senior-Level Attention',
        text: 'You work directly with experienced professionals who make decisions quickly and treat your cargo as their own.',
      },
      {
        title: 'Multimodal Flexibility',
        text: 'Air, sea and road combined intelligently to balance speed, cost and reliability for every shipment.',
      },
      {
        title: 'Proactive Visibility',
        text: 'Clear status updates at every milestone, and early alerts with ready solutions if anything changes.',
      },
    ],
    processEyebrow: 'How we work',
    processStepLabel: 'Step',
    processTitle: 'A Proven Process, From Enquiry to Delivery',
    steps: [
      {
        title: 'Consult & Quote',
        text: 'We study your cargo, route and timeline, then send a clear, all-inclusive quotation.',
      },
      {
        title: 'Plan & Prepare',
        text: 'We book capacity, prepare documentation and complete all pre-shipment compliance.',
      },
      {
        title: 'Move & Monitor',
        text: 'Your cargo moves on the optimal route while we monitor every milestone and keep you informed.',
      },
      {
        title: 'Clear & Deliver',
        text: 'We clear customs, settle duties and deliver to your door, on time and in full.',
      },
    ],
  },
  ar: {
    whyEyebrow: 'لماذا DDP Egypt',
    whyTitle: 'لماذا تختار الشركات الرائدة DDP Egypt',
    pillars: [
      {
        title: 'شريك واحد ومسؤولية كاملة',
        text: 'جهة اتصال واحدة تتولّى شحنتك من الاستلام حتى التسليم النهائي. لا تنقّل بين الأطراف، ولا تبادل للمسؤوليات.',
      },
      {
        title: 'وضوح كامل في التكلفة النهائية',
        text: 'نقدّم لك تكلفة النقل والتخليص والرسوم والضرائب مسبقًا في سعر واحد شامل، لتخطط وتسعّر وتبيع بثقة.',
      },
      {
        title: 'تمكّن جمركي متخصص',
        text: 'خبراء في الإجراءات الجمركية المصرية، بما فيها نظام التسجيل المسبق للشحنات (ACI) ومنصة نافذة، لضمان امتثال شحنتك واستمرار حركتها دون تأخير.',
      },
      {
        title: 'اهتمام مباشر من الخبراء',
        text: 'تتعامل مباشرة مع متخصصين ذوي خبرة، يتخذون القرار بسرعة ويتعاملون مع شحنتك كأنها شحنتهم.',
      },
      {
        title: 'مرونة متعددة الوسائط',
        text: 'نمزج بذكاء بين الشحن الجوي والبحري والبري لتحقيق التوازن الأمثل بين السرعة والتكلفة والموثوقية.',
      },
      {
        title: 'متابعة استباقية وشفافية تامة',
        text: 'تحديثات واضحة في كل مرحلة، وتنبيهات مبكرة مع حلول جاهزة عند حدوث أي تغيير.',
      },
    ],
    processEyebrow: 'كيف نعمل',
    processStepLabel: 'الخطوة',
    processTitle: 'منهجية مُجرّبة، من الاستفسار حتى التسليم',
    steps: [
      {
        title: 'الاستشارة وعرض السعر',
        text: 'ندرس طبيعة بضائعك ومسارها وجدولها الزمني، ثم نرسل إليك عرض سعر واضحًا وشاملًا.',
      },
      {
        title: 'التخطيط والتجهيز',
        text: 'نحجز المساحات اللازمة، ونجهّز المستندات، ونستكمل جميع متطلبات الامتثال قبل الشحن.',
      },
      {
        title: 'النقل والمتابعة',
        text: 'تنطلق شحنتك عبر المسار الأمثل، بينما نتابع كل مرحلة ونطلعك على المستجدات أولًا بأول.',
      },
      {
        title: 'التخليص والتسليم',
        text: 'ننهي الإجراءات الجمركية، ونسدّد الرسوم، ونسلّم الشحنة إلى بابك، كاملة وفي موعدها.',
      },
    ],
  },
} as const;

export function HomepageAdditions({ locale }: { locale: 'en' | 'ar' }) {
  const copy = content[locale];

  return (
    <>
      <section
        className="section homepage-why"
        aria-labelledby="homepage-why-title"
      >
        <div className="wrap">
          <div className="homepage-addition-heading" data-reveal-group>
            <p className="eyebrow" data-reveal>
              {copy.whyEyebrow}
            </p>
            <h2 id="homepage-why-title" data-reveal>
              {copy.whyTitle}
            </h2>
          </div>
          <div className="homepage-pillar-grid" data-reveal-group>
            {copy.pillars.map((pillar, index) => {
              const Icon = pillarIcons[index % pillarIcons.length];
              return (
                <article
                  className="homepage-pillar"
                  data-reveal
                  key={pillar.title}
                >
                  <div className="homepage-pillar-top">
                    <span className="homepage-pillar-icon" aria-hidden="true">
                      <Icon strokeWidth={1.6} />
                    </span>
                    <span
                      className="homepage-addition-number"
                      aria-hidden="true"
                    >
                      {String(index + 1).padStart(2, '0')}
                    </span>
                  </div>
                  <h3>{pillar.title}</h3>
                  <p>{pillar.text}</p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <ProcessTimeline
        eyebrow={copy.processEyebrow}
        title={copy.processTitle}
        stepLabel={copy.processStepLabel}
        steps={copy.steps}
      />
    </>
  );
}
