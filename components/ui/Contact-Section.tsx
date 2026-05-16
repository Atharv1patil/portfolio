'use client';

import { useState, useRef } from "react";
import emailjs from '@emailjs/browser';
import { Button } from "../retroui/Button";
import { Input } from "../retroui/Input";
import { Textarea } from "../retroui/Textarea";
import { toast } from "sonner";

export default function ContactSection() {
  const formRef = useRef<HTMLFormElement>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const validateForm = (formData: FormData) => {
    const newErrors: Record<string, string> = {};

    const name = formData.get('user_name')?.toString().trim() || '';
    const email = formData.get('user_email')?.toString().trim() || '';
    const message = formData.get('message')?.toString().trim() || '';

    if (!name) {
      newErrors.user_name = "Yo! What's your name? I can't reply to a ghost!!";
    } else if (name.length < 2) {
      newErrors.user_name = "Name too short bro, at least give me 2 characters!";
    }

    if (!email) {
      newErrors.user_email = "How will I know who you are without an email!?";
    } else if (!email.includes('@') || !email.includes('.')) {
      newErrors.user_email = "That doesn't look like a valid email address...";
    }

    if (!message) {
      newErrors.message = "Come on! Don't leave me hanging. Write something! ✍️🔥";
    } else if (message.length < 10) {
      newErrors.message = "That's too short! Tell me more about your idea!!";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!formRef.current) return;

    const formData = new FormData(formRef.current);

    if (!validateForm(formData)) {
      return;
    }

    setIsSubmitting(true);
    setErrors({});

    try {
      await emailjs.sendForm(
        'service_nkgoqih',
        'template_cywcjxm',
        formRef.current,
        '-vZADBpDmc7CHSBjQ'
      );

      toast("Message sent successfully! 🎉", {
        description: "I'll get back to you as soon as possible!",
        cancel: {
          label: "Close",
          onClick: () => {},
        },
      });
      formRef.current.reset();
    } catch (error) {
      toast("Something went wrong. 😕", {
        description: "Please try again later or email me directly.",
        cancel: {
          label: "Close",
          onClick: () => {},
        },
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="relative bg-white py-20 border-t-4 border-black">
      <div className="container mx-auto px-6 max-w-5xl">
        <div className="grid lg:grid-cols-2 gap-12 items-center">

          {/* Left Side */}
          <div>
            <div className="inline-block px-5 py-1.5 border-2 border-black bg-yellow-300 font-bold uppercase tracking-wider text-sm mb-6">
              LET'S CONNECT
            </div>

            <h2 className="text-5xl md:text-6xl font-head font-black leading-tight mb-6">
              HAVE A PROJECT IN MIND?
            </h2>

            <p className="text-xl text-zinc-700 max-w-md">
              I'm currently open to internships, freelance opportunities,
              and interesting collaborations.
            </p>

            <div className="mt-10 space-y-3 text-lg">
              <p><span className="font-bold">Email:</span> atharvp540gmail.com</p>
              <p><span className="font-bold">Location:</span> India</p>
            </div>
          </div>

          {/* Right Side - Contact Form */}
          <div className="bg-white border-4 border-black shadow-[12px_12px_0px_0px_rgba(0,0,0,1)] p-8 rounded-2xl">
            <form ref={formRef} onSubmit={handleSubmit} className="space-y-6">

              <div>
                <label className="block font-bold mb-2">Your Name</label>
                <Input
                  type="text"
                  name="user_name"
                  placeholder="Your Name"
                  aria-invalid={!!errors.user_name}
                  className="rounded-xl focus:ring-2 focus:ring-yellow-400"
                />
                {errors.user_name && (
                  <p className="text-red-600 text-sm mt-1 font-medium">{errors.user_name}</p>
                )}
              </div>

              <div>
                <label className="block font-bold mb-2">Email Address</label>
                <Input
                  type="email"
                  name="user_email"
                  placeholder="you@example.com"
                  aria-invalid={!!errors.user_email}
                  className="rounded-xl focus:ring-2 focus:ring-yellow-400"
                />
                {errors.user_email && (
                  <p className="text-red-600 text-sm mt-1 font-medium">{errors.user_email}</p>
                )}
              </div>

              <div>
                <label className="block font-bold mb-2">Message</label>
                <Textarea
                  name="message"
                  rows={6}
                  placeholder="Hi Atharv, I have an interesting project..."
                  aria-invalid={!!errors.message}
                  className="rounded-xl focus:ring-2 focus:ring-yellow-400 resize-y"
                />
                {errors.message && (
                  <p className="text-red-600 text-sm mt-1 font-medium">{errors.message}</p>
                )}
              </div>

              <Button
                type="submit"
                size="lg"
                variant="default"
                disabled={isSubmitting}
                className="w-full text-lg py-4 shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]"
              >
                {isSubmitting ? "SENDING..." : "SEND MESSAGE"}
              </Button>

            </form>
          </div>
        </div>
      </div>
    </section>
  );
}