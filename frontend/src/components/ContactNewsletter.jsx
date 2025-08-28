import React, { useState } from 'react';
import { Card } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Textarea } from './ui/textarea';
import { Mail, Send, MapPin, Phone } from 'lucide-react';

export const ContactNewsletter = () => {
  const [email, setEmail] = useState('');
  const [name, setName] = useState('');
  const [message, setMessage] = useState('');

  const handleNewsletterSubmit = (e) => {
    e.preventDefault();
    // Mock newsletter signup
    alert('Thanks for subscribing to our newsletter!');
    setEmail('');
  };

  const handleContactSubmit = (e) => {
    e.preventDefault();
    // Mock contact form submission
    alert('Message sent! We\'ll get back to you soon.');
    setName('');
    setEmail('');
    setMessage('');
  };

  return (
    <section id="contact" className="py-16 lg:py-20 bg-slate-50 dark:bg-slate-800/50">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
          {/* Newsletter Section */}
          <div>
            <div className="mb-8">
              <h2 className="text-3xl lg:text-4xl font-bold mb-4 text-slate-800 dark:text-white">
                Stay in the Loop
              </h2>
              <p className="text-lg text-slate-600 dark:text-slate-300">
                Get daily surf reports, wave forecasts, and exclusive updates delivered to your inbox
              </p>
            </div>

            <Card className="p-6 lg:p-8 bg-gradient-to-br from-teal-50 to-cyan-50 dark:from-teal-900/20 dark:to-cyan-900/20 border-teal-200/50 dark:border-teal-700/50">
              <div className="flex items-center mb-6">
                <div className="w-12 h-12 bg-teal-600 rounded-lg flex items-center justify-center mr-4">
                  <Mail className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-slate-800 dark:text-white">Daily Surf Report</h3>
                  <p className="text-sm text-slate-600 dark:text-slate-400">Join 10,000+ surfers worldwide</p>
                </div>
              </div>

              <form onSubmit={handleNewsletterSubmit} className="space-y-4">
                <Input
                  type="email"
                  placeholder="Enter your email address"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="bg-white dark:bg-slate-700 border-slate-300 dark:border-slate-600"
                  required
                />
                <Button 
                  type="submit" 
                  className="w-full bg-teal-600 hover:bg-teal-700 text-white font-medium py-3 transition-all duration-300 shadow-lg hover:shadow-xl"
                >
                  <Send className="w-4 h-4 mr-2" />
                  Subscribe to Newsletter
                </Button>
              </form>

              <div className="mt-6 text-xs text-slate-600 dark:text-slate-400">
                ✓ Daily surf conditions &nbsp;&nbsp; ✓ Wave forecasts &nbsp;&nbsp; ✓ Weather alerts
              </div>
            </Card>

            {/* Contact Info */}
            <div className="mt-8 space-y-4">
              <div className="flex items-center text-slate-600 dark:text-slate-400">
                <MapPin className="w-5 h-5 mr-3 text-teal-600 dark:text-teal-400" />
                <span>Malibu, California</span>
              </div>
              <div className="flex items-center text-slate-600 dark:text-slate-400">
                <Phone className="w-5 h-5 mr-3 text-teal-600 dark:text-teal-400" />
                <span>+1 (555) 123-SURF</span>
              </div>
              <div className="flex items-center text-slate-600 dark:text-slate-400">
                <Mail className="w-5 h-5 mr-3 text-teal-600 dark:text-teal-400" />
                <span>hello@surfcam.live</span>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div>
            <div className="mb-8">
              <h2 className="text-3xl lg:text-4xl font-bold mb-4 text-slate-800 dark:text-white">
                Get in Touch
              </h2>
              <p className="text-lg text-slate-600 dark:text-slate-300">
                Have a question or want to partner with us? We'd love to hear from you
              </p>
            </div>

            <Card className="p-6 lg:p-8">
              <form onSubmit={handleContactSubmit} className="space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <Input
                    type="text"
                    placeholder="Your Name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="bg-white dark:bg-slate-700 border-slate-300 dark:border-slate-600"
                    required
                  />
                  <Input
                    type="email"
                    placeholder="Your Email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="bg-white dark:bg-slate-700 border-slate-300 dark:border-slate-600"
                    required
                  />
                </div>
                
                <Textarea
                  placeholder="Your Message"
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  className="min-h-[120px] bg-white dark:bg-slate-700 border-slate-300 dark:border-slate-600"
                  required
                />
                
                <Button 
                  type="submit" 
                  className="w-full bg-teal-600 hover:bg-teal-700 text-white font-medium py-3 transition-all duration-300 shadow-lg hover:shadow-xl"
                >
                  <Send className="w-4 h-4 mr-2" />
                  Send Message
                </Button>
              </form>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
};