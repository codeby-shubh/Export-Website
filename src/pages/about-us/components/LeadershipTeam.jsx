import React from 'react';
import Image from '../../../components/AppImage';
import Icon from '../../../components/AppIcon';

const LeadershipTeam = () => {
  const leaders = [
  {
    name: "Robert Chen",
    position: "Chief Executive Officer",
    image: "https://img.rocket.new/generatedImages/rocket_gen_img_1bd81bcbd-1763299899173.png",
    imageAlt: "Professional Asian man in navy blue suit with confident smile standing against modern office background",
    experience: "25+ years in international logistics",
    credentials: "MBA Harvard Business School, Former VP at Maersk Line",
    bio: "Robert leads GlobalForwarders with vision for digital transformation in logistics industry. His expertise in supply chain optimization and strategic partnerships has driven company\'s expansion across six continents.",
    linkedin: "#"
  },
  {
    name: "Maria Rodriguez",
    position: "Chief Operations Officer",
    image: "https://img.rocket.new/generatedImages/rocket_gen_img_11a4bd2b8-1763294780772.png",
    imageAlt: "Professional Hispanic woman with shoulder-length brown hair in charcoal business suit smiling warmly in corporate setting",
    experience: "20+ years in freight operations",
    credentials: "MS Supply Chain Management MIT, Six Sigma Black Belt",
    bio: "Maria oversees global operations ensuring seamless execution of complex logistics solutions. Her focus on operational excellence and continuous improvement has elevated service standards across all regions.",
    linkedin: "#"
  },
  {
    name: "James Thompson",
    position: "Chief Technology Officer",
    image: "https://img.rocket.new/generatedImages/rocket_gen_img_11d2f9611-1763296666779.png",
    imageAlt: "Professional Caucasian man with short gray hair wearing black turtleneck and glasses in modern tech office environment",
    experience: "18+ years in logistics technology",
    credentials: "PhD Computer Science Stanford, Former Director at Amazon Logistics",
    bio: "James drives technological innovation with AI-powered tracking systems and automated documentation platforms. His leadership in digital transformation has positioned company at forefront of logistics technology.",
    linkedin: "#"
  },
  {
    name: "Aisha Patel",
    position: "Chief Financial Officer",
    image: "https://img.rocket.new/generatedImages/rocket_gen_img_1f953953d-1763294126115.png",
    imageAlt: "Professional South Asian woman in burgundy blazer with confident expression in modern financial office setting",
    experience: "22+ years in corporate finance",
    credentials: "CPA, MBA Wharton School, Former CFO at DHL Express",
    bio: "Aisha manages financial strategy and risk management with focus on sustainable growth. Her expertise in international finance and regulatory compliance ensures fiscal stability across global operations.",
    linkedin: "#"
  }];


  return (
    <section className="section-spacing bg-muted">
      <div className="container-custom">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4">
            Leadership Excellence
          </h2>
          <p className="text-lg text-muted-foreground">
            Our executive team brings decades of combined experience in international logistics, technology innovation, and strategic business development.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {leaders?.map((leader, index) =>
          <div
            key={index}
            className="card-elevated bg-card hover:shadow-xl transition-all duration-300 fade-in">

              <div className="flex flex-col sm:flex-row gap-6">
                <div className="relative w-32 h-32 flex-shrink-0 mx-auto sm:mx-0">
                  <div className="w-full h-full rounded-xl overflow-hidden">
                    <Image
                    src={leader?.image}
                    alt={leader?.imageAlt}
                    className="w-full h-full object-cover" />

                  </div>
                  <div className="absolute -bottom-2 -right-2 w-10 h-10 bg-accent rounded-full flex items-center justify-center shadow-lg">
                    <Icon name="Award" size={20} color="white" />
                  </div>
                </div>

                <div className="flex-1 text-center sm:text-left">
                  <h3 className="text-xl font-bold text-foreground mb-1">
                    {leader?.name}
                  </h3>
                  <p className="text-accent font-semibold mb-2">
                    {leader?.position}
                  </p>
                  <div className="space-y-2 mb-4">
                    <div className="flex items-start gap-2 text-sm text-muted-foreground justify-center sm:justify-start">
                      <Icon name="Briefcase" size={16} className="mt-0.5 flex-shrink-0" />
                      <span>{leader?.experience}</span>
                    </div>
                    <div className="flex items-start gap-2 text-sm text-muted-foreground justify-center sm:justify-start">
                      <Icon name="GraduationCap" size={16} className="mt-0.5 flex-shrink-0" />
                      <span>{leader?.credentials}</span>
                    </div>
                  </div>
                  <p className="text-sm text-muted-foreground leading-relaxed mb-4">
                    {leader?.bio}
                  </p>
                  <a
                  href={leader?.linkedin}
                  className="inline-flex items-center gap-2 text-accent hover:text-accent/80 transition-colors text-sm font-semibold">

                    <Icon name="Linkedin" size={18} />
                    Connect on LinkedIn
                  </a>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>);

};

export default LeadershipTeam;