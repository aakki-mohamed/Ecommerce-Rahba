import React from 'react';
import Icon from '../../../components/AppIcon';

const ContactInfo = () => {
  const contactMethods = [
    {
      icon: 'Mail',
      title: 'Email Us',
      primary: 'hello@rahbacooperative.com',
      secondary: 'partnerships@rahbacooperative.com',
      description: 'General inquiries and partnerships',
      action: 'mailto:hello@rahbacooperative.com'
    },
    {
      icon: 'Phone',
      title: 'Call Us',
      primary: '+212 5 24 38 79 00',
      secondary: '+1 (555) 123-4567',
      description: 'Mon-Fri 9AM-6PM (GMT+1)',
      action: 'tel:+212524387900'
    },
    {
      icon: 'MapPin',
      title: 'Visit Us',
      primary: 'Marrakech Cooperative Center',
      secondary: 'Rue de la Kasbah, Medina, Marrakech 40000, Morocco',
      description: 'Main cooperative headquarters',
      action: 'https://maps.google.com/?q=31.6295,7.9811'
    },
    
  ];

  const businessHours = [
    { day: 'Monday - Friday', hours: '9:00 AM - 6:00 PM' },
    { day: 'Saturday', hours: '10:00 AM - 4:00 PM' },
    { day: 'Sunday', hours: 'Closed' },
    { day: 'Moroccan Holidays', hours: 'Closed' }
  ];

  const socialLinks = [
    { name: 'Instagram', icon: 'Instagram', url: 'https://instagram.com/rahbacooperative', followers: '12.5K' },
    { name: 'Facebook', icon: 'Facebook', url: 'https://facebook.com/rahbacooperative', followers: '8.2K' },
    { name: 'Twitter', icon: 'Twitter', url: 'https://twitter.com/rahbacooperative', followers: '5.1K' },
    { name: 'YouTube', icon: 'Youtube', url: 'https://youtube.com/rahbacooperative', followers: '3.8K' }
  ];

  return (
    <div className="space-y-8">
      {/* Contact Methods */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {contactMethods?.map((method, index) => (
          <div key={index} className="bg-card rounded-lg p-6 gentle-shadow hover:warm-shadow transition-all duration-300">
            <div className="flex items-start space-x-4">
              <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                <Icon name={method?.icon} size={24} className="text-primary" />
              </div>
              <div className="flex-1 min-w-0">
                <h3 className="text-lg font-semibold text-foreground mb-1">{method?.title}</h3>
                <p className="text-foreground font-medium mb-1">{method?.primary}</p>
                {method?.secondary && (
                  <p className="text-sm text-muted-foreground mb-2">{method?.secondary}</p>
                )}
                <p className="text-xs text-muted-foreground mb-3">{method?.description}</p>
                <section id="contact"> 
                   <a
                  href={method?.action}
                  className="inline-flex items-center text-sm font-medium text-primary hover:text-primary/80 transition-colors"
                >

                  Contact Now
                  <Icon name="ExternalLink" size={14} className="ml-1" />
                </a>
                   </section>

               
              </div>
            </div>
          </div>
        ))}
      </div>
      {/* Business Hours */}
      <div className="bg-card rounded-lg p-6 gentle-shadow">
        <div className="flex items-center space-x-3 mb-4">
          <div className="w-10 h-10 bg-secondary/10 rounded-lg flex items-center justify-center">
            <Icon name="Clock" size={20} className="text-secondary" />
          </div>
          <h3 className="text-lg font-semibold text-foreground">Business Hours</h3>
        </div>
        <div className="space-y-3">
          {businessHours?.map((schedule, index) => (
            <div key={index} className="flex justify-between items-center py-2 border-b border-border last:border-b-0">
              <span className="text-sm font-medium text-foreground">{schedule?.day}</span>
              <span className="text-sm text-muted-foreground">{schedule?.hours}</span>
            </div>
          ))}
        </div>
        <div className="mt-4 p-3 bg-warning/10 rounded-lg">
          <p className="text-sm text-warning-foreground">
            <Icon name="Info" size={16} className="inline mr-2" />
            Response time: We typically respond to all inquiries within 24 hours during business days.
          </p>
        </div>
      </div>
      {/* Social Media */}
      <div className="bg-card rounded-lg p-6 gentle-shadow">
        <div className="flex items-center space-x-3 mb-4">
          <div className="w-10 h-10 bg-accent/10 rounded-lg flex items-center justify-center">
            <Icon name="Share2" size={20} className="text-accent" />
          </div>
          <h3 className="text-lg font-semibold text-foreground">Follow Our Journey</h3>
        </div>
        <p className="text-sm text-muted-foreground mb-4">
          Stay connected with our artisan community and see the latest creations, behind-the-scenes content, and cultural stories.
        </p>
        <div className="grid grid-cols-2 gap-3">
          {socialLinks?.map((social, index) => (
            <a
              key={index}
              href={social?.url}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between p-3 border border-border rounded-lg hover:border-primary/50 hover:bg-primary/5 transition-all duration-300"
            >
              <div className="flex items-center space-x-3">
                <Icon name={social?.icon} size={18} className="text-muted-foreground" />
                <span className="text-sm font-medium text-foreground">{social?.name}</span>
              </div>
              <span className="text-xs text-muted-foreground">{social?.followers}</span>
            </a>
          ))}
        </div>
      </div>
      {/* Emergency Contact */}
      <div className="bg-error/5 border border-error/20 rounded-lg p-4">
        <div className="flex items-start space-x-3">
          <Icon name="AlertTriangle" size={20} className="text-error flex-shrink-0 mt-0.5" />
          <div>
            <h4 className="text-sm font-semibold text-error mb-1">Urgent Partnership Inquiries</h4>
            <p className="text-sm text-error/80 mb-2">
              For time-sensitive partnership opportunities or wholesale orders, contact our priority line:
            </p>
            <a
              href="tel:+212524387901"
              className="inline-flex items-center text-sm font-medium text-error hover:text-error/80 transition-colors"
            >
              +212 5 24 38 79 01
              <Icon name="Phone" size={14} className="ml-1" />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContactInfo;