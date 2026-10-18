import React, { useState } from 'react';
import { Mail, Send, Sparkles, AlertCircle, CheckCircle2, Copy } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './SocialIcons';
import { profileData } from '../data/profile';

export const ContactSection: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isCopied, setIsCopied] = useState(false);
  const [sentNotice, setSentNotice] = useState(false);

  const validate = () => {
    const newErrors: Record<string, string> = {};
    if (!formData.name.trim()) newErrors.name = 'Please provide your name.';
    if (!formData.email.trim()) {
      newErrors.email = 'Please provide your email address.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Please provide a valid email format.';
    }
    if (!formData.message.trim()) newErrors.message = 'Please provide your message.';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    // Trigger user mail client with prefilled parameters
    const mailtoUrl = `mailto:${profileData.email}?subject=${encodeURIComponent(
      formData.subject || `Inquiry from ${formData.name}`
    )}&body=${encodeURIComponent(
      `Name: ${formData.name}\nEmail: ${formData.email}\n\nMessage:\n${formData.message}`
    )}`;

    window.location.href = mailtoUrl;
    setSentNotice(true);
  };

  const copyEmail = () => {
    navigator.clipboard.writeText(profileData.email);
    setIsCopied(true);
    setTimeout(() => setIsCopied(false), 2500);
  };

  return (
    <section id="contact" className="py-24 scroll-mt-20 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-[#151520] border border-white/[0.08] text-xs font-mono text-[#8B5CF6]">
            <Sparkles className="w-3.5 h-3.5" />
            <span>GET IN TOUCH</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-heading font-bold text-white tracking-tight">
            Let's Connect
          </h2>
          <div className="w-16 h-1 bg-gradient-to-r from-[#8B5CF6] to-[#22D3EE] mx-auto rounded-full" />
          <p className="text-sm sm:text-base text-zinc-400 pt-2 max-w-2xl mx-auto leading-relaxed">
            Interested in AI, machine learning, agentic systems, full-stack development, research, or open-source collaboration? Feel free to connect with me.
          </p>
        </div>

        {/* Contact Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 max-w-5xl mx-auto">
          
          {/* Direct Contact Channels (Left Column) */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-[#151520] border border-white/[0.08] rounded-2xl p-7 space-y-6">
              <h3 className="text-lg font-heading font-bold text-white mb-2">
                Direct Channels
              </h3>
              <p className="text-xs text-zinc-400 leading-relaxed">
                I am actively seeking internship opportunities, research collaborations, and open-source contributions. Reach out via email or connect on LinkedIn and GitHub.
              </p>

              {/* Email Card with Copy button */}
              <div className="bg-[#11111A] border border-white/[0.06] rounded-xl p-4 space-y-2">
                <div className="flex items-center justify-between text-xs font-mono text-zinc-400">
                  <span className="flex items-center space-x-1.5">
                    <Mail className="w-3.5 h-3.5 text-[#8B5CF6]" />
                    <span>Email Address</span>
                  </span>
                  <button
                    onClick={copyEmail}
                    className="flex items-center space-x-1 text-[11px] text-[#22D3EE] hover:underline"
                    aria-label="Copy email address"
                  >
                    {isCopied ? (
                      <>
                        <CheckCircle2 className="w-3 h-3 text-emerald-400" />
                        <span className="text-emerald-400">Copied!</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3 h-3" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </div>
                <a
                  href={`mailto:${profileData.email}`}
                  className="block text-sm font-mono font-medium text-white hover:text-[#22D3EE] transition-colors break-all"
                >
                  {profileData.email}
                </a>
              </div>

              {/* Profiles */}
              <div className="space-y-3 pt-2">
                <a
                  href={profileData.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between p-3.5 rounded-xl bg-[#11111A] hover:bg-[#181827] border border-white/[0.06] hover:border-[#8B5CF6]/50 transition-all text-xs font-medium text-zinc-300 hover:text-white group"
                >
                  <span className="flex items-center space-x-3">
                    <GithubIcon className="w-4 h-4 text-[#8B5CF6]" />
                    <span>GitHub Profile</span>
                  </span>
                  <span className="text-zinc-500 font-mono text-[11px] group-hover:text-zinc-300">
                    @prem290 →
                  </span>
                </a>

                <a
                  href={profileData.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between p-3.5 rounded-xl bg-[#11111A] hover:bg-[#181827] border border-white/[0.06] hover:border-[#22D3EE]/50 transition-all text-xs font-medium text-zinc-300 hover:text-white group"
                >
                  <span className="flex items-center space-x-3">
                    <LinkedinIcon className="w-4 h-4 text-[#22D3EE]" />
                    <span>LinkedIn Profile</span>
                  </span>
                  <span className="text-zinc-500 font-mono text-[11px] group-hover:text-zinc-300">
                    Connect →
                  </span>
                </a>
              </div>
            </div>
          </div>

          {/* Interactive Message Form (Right Column) */}
          <div className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              className="bg-[#151520] border border-white/[0.08] rounded-2xl p-7 space-y-4 shadow-xl"
              noValidate
            >
              <div className="flex items-center justify-between mb-2">
                <h3 className="text-lg font-heading font-bold text-white">
                  Send a Direct Message
                </h3>
                <span className="text-[11px] font-mono text-zinc-500">
                  Pre-populates your mail client
                </span>
              </div>

              {/* Notice explaining client email trigger */}
              <div className="flex items-start space-x-2.5 p-3 rounded-xl bg-[#11111A]/80 border border-white/[0.06] text-xs text-zinc-400">
                <AlertCircle className="w-4 h-4 text-[#22D3EE] shrink-0 mt-0.5" />
                <span>
                  <strong>Note:</strong> Static deployment environment. Submitting this form prepares and triggers your default email client directed to <strong>{profileData.email}</strong>.
                </span>
              </div>

              {/* Form Fields */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="name" className="block text-xs font-mono text-zinc-400 mb-1.5">
                    Your Name *
                  </label>
                  <input
                    id="name"
                    type="text"
                    value={formData.name}
                    onChange={(e) => {
                      setFormData({ ...formData, name: e.target.value });
                      if (errors.name) setErrors({ ...errors, name: '' });
                    }}
                    placeholder="e.g. John Doe"
                    className="w-full bg-[#11111A] border border-white/[0.08] focus:border-[#8B5CF6] focus:ring-1 focus:ring-[#8B5CF6] rounded-xl px-3.5 py-2.5 text-sm text-white placeholder-zinc-600 outline-none transition-colors"
                  />
                  {errors.name && (
                    <p className="text-[11px] text-rose-400 mt-1">{errors.name}</p>
                  )}
                </div>

                <div>
                  <label htmlFor="email" className="block text-xs font-mono text-zinc-400 mb-1.5">
                    Your Email *
                  </label>
                  <input
                    id="email"
                    type="email"
                    value={formData.email}
                    onChange={(e) => {
                      setFormData({ ...formData, email: e.target.value });
                      if (errors.email) setErrors({ ...errors, email: '' });
                    }}
                    placeholder="e.g. john@example.com"
                    className="w-full bg-[#11111A] border border-white/[0.08] focus:border-[#8B5CF6] focus:ring-1 focus:ring-[#8B5CF6] rounded-xl px-3.5 py-2.5 text-sm text-white placeholder-zinc-600 outline-none transition-colors"
                  />
                  {errors.email && (
                    <p className="text-[11px] text-rose-400 mt-1">{errors.email}</p>
                  )}
                </div>
              </div>

              <div>
                <label htmlFor="subject" className="block text-xs font-mono text-zinc-400 mb-1.5">
                  Subject
                </label>
                <input
                  id="subject"
                  type="text"
                  value={formData.subject}
                  onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                  placeholder="e.g. Collaboration on Agentic AI / Internship"
                  className="w-full bg-[#11111A] border border-white/[0.08] focus:border-[#8B5CF6] focus:ring-1 focus:ring-[#8B5CF6] rounded-xl px-3.5 py-2.5 text-sm text-white placeholder-zinc-600 outline-none transition-colors"
                />
              </div>

              <div>
                <label htmlFor="message" className="block text-xs font-mono text-zinc-400 mb-1.5">
                  Message *
                </label>
                <textarea
                  id="message"
                  rows={4}
                  value={formData.message}
                  onChange={(e) => {
                    setFormData({ ...formData, message: e.target.value });
                    if (errors.message) setErrors({ ...errors, message: '' });
                  }}
                  placeholder="Describe your project, question, or opportunity..."
                  className="w-full bg-[#11111A] border border-white/[0.08] focus:border-[#8B5CF6] focus:ring-1 focus:ring-[#8B5CF6] rounded-xl px-3.5 py-2.5 text-sm text-white placeholder-zinc-600 outline-none transition-colors resize-none"
                />
                {errors.message && (
                  <p className="text-[11px] text-rose-400 mt-1">{errors.message}</p>
                )}
              </div>

              {sentNotice && (
                <div className="p-3 rounded-xl bg-emerald-950/40 border border-emerald-500/30 text-emerald-300 text-xs flex items-center space-x-2">
                  <CheckCircle2 className="w-4 h-4 shrink-0 text-emerald-400" />
                  <span>Your email client was opened with your message. If it did not open, click the direct email link on the left!</span>
                </div>
              )}

              <button
                type="submit"
                className="w-full inline-flex items-center justify-center space-x-2 px-6 py-3.5 rounded-xl bg-gradient-to-r from-[#8B5CF6] to-[#7C3AED] hover:from-[#9333EA] hover:to-[#6366F1] text-white font-semibold text-sm shadow-lg shadow-[#8B5CF6]/20 transition-all duration-200 hover:-translate-y-0.5"
              >
                <Send className="w-4 h-4" />
                <span>Compose & Send Email</span>
              </button>
            </form>
          </div>

        </div>

      </div>
    </section>
  );
};
