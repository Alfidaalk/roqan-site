import { MessageCircle, CalendarCheck, ShieldCheck } from 'lucide-react';

const FEATURES = [
  {
    Icon: MessageCircle,
    h: 'Every message answered',
    p: 'Patients write at every hour. roqan replies in seconds, in their language, in your clinic’s voice.',
  },
  {
    Icon: CalendarCheck,
    h: 'Booked, not buried',
    p: 'Appointments are confirmed, rescheduled, and reminded — without your front desk lifting a finger.',
  },
  {
    Icon: ShieldCheck,
    h: 'Quietly in control',
    p: 'You see every conversation. roqan hands off to your team the moment a patient needs a person.',
  },
];

export default function Features() {
  return (
    <section id="how">
      <div className="wrap">
        <div className="features-head">
          <hr className="accent-rule" />
          <h2>Care that keeps pace with your patients.</h2>
        </div>
        <div className="feature-grid">
          {FEATURES.map(({ Icon, h, p }) => (
            <div className="card" key={h}>
              <div className="ic">
                <Icon size={26} strokeWidth={1.5} />
              </div>
              <h3>{h}</h3>
              <p>{p}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
