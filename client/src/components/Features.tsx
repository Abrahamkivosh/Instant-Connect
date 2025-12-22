import { Zap, Clock, ShieldCheck, MapPin } from "lucide-react";

const features = [
  {
    icon: Zap,
    title: "Blazing Fast Speed",
    description: "Enjoy buffer-free streaming and lag-free gaming with our high-speed fiber network optimized for low latency."
  },
  {
    icon: Clock,
    title: "99.9% Uptime",
    description: "Our redundant network infrastructure ensures you stay connected when it matters most, day or night."
  },
  {
    icon: ShieldCheck,
    title: "Secure Connection",
    description: "Your privacy matters. We provide secure, encrypted connections to keep your personal data safe online."
  },
  {
    icon: MapPin,
    title: "Local Machakos Focus",
    description: "Born and bred in Machakos County. We understand local needs and provide rapid on-site support."
  }
];

export function Features() {
  return (
    <section id="features" className="py-24 bg-white relative overflow-hidden">
      {/* Decorative background blobs */}
      <div className="absolute top-0 left-0 w-[500px] h-[500px] bg-blue-50/50 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2" />
      <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-cyan-50/50 rounded-full blur-3xl translate-x-1/2 translate-y-1/2" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-bold font-display text-slate-900 mb-4">
            Why Choose <span className="text-primary">InstantNet</span>?
          </h2>
          <p className="text-lg text-slate-600">
            We don't just sell internet; we provide a gateway to the world with reliability you can trust.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, idx) => (
            <div 
              key={idx}
              className="group p-8 rounded-3xl bg-slate-50 border border-slate-100 hover:bg-white hover:shadow-xl hover:shadow-slate-200/50 transition-all duration-300"
            >
              <div className="w-14 h-14 rounded-2xl bg-white shadow-md flex items-center justify-center mb-6 group-hover:scale-110 group-hover:shadow-lg transition-all duration-300 text-primary">
                <feature.icon className="w-7 h-7" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">{feature.title}</h3>
              <p className="text-slate-600 leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
