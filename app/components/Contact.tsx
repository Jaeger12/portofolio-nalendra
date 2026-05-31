"use client";

import Image from "next/image";
import { useState } from "react";
import { motion } from "framer-motion";
import {
   slideRight,
   imageReveal,
   staggerContainer,
   fadeUp,
} from "../lib/animation";

export default function Contact() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [message, setMessage] = useState("");
  const whatsappNumber = "6289677220015";

  const handleSend = () => {
    const text = `Halo, nama saya ${name || ""}. Saya ingin bertanya: ${message || ""}`;
    const url = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(text)}`;

    window.open(url, "_blank");
  };

  return (
    <motion.section
      id="contact"
      className="
        relative
        min-h-screen
        overflow-hidden
      "
      variants={staggerContainer}
      initial="hidden"
      whileInView="show"
      viewport={{
        once: false,
        amount: 0.35,
      }}
    >
      {/* BACKGROUND */}
      <div className="absolute inset-0">
        <Image
          src="/images/contact-bg.jpg"
          alt="background"
          fill
          preload
          sizes="100vw"
          className="object-cover object-center"
        />

        {/* DARK OVERLAY */}
        <div className="absolute inset-0 bg-black/60" />
      </div>

      {/* CONTENT */}
      <div className="relative z-10 flex min-h-screen items-center justify-center px-5 py-20 sm:px-8 md:px-12 lg:px-17.5 lg:py-17.5">
        <div className="grid w-full max-w-362.5 grid-cols-1 items-center gap-8 lg:grid-cols-[240px_minmax(0,760px)] lg:gap-24 xl:gap-90">

          {/* LEFT SIDE */}
          <motion.div variants={slideRight} className="flex h-auto flex-col justify-between lg:h-155">
            <p className="max-w-[36rem] text-[14px] leading-[1.8] text-zinc-300 md:text-[16px] lg:mt-110 lg:max-w-72.5 lg:text-[17px]">
              Get in touch with us for any inquiries or collaboration opportunities.
            </p>
          </motion.div>

          {/* RIGHT SIDE */}
          <div className="w-full max-w-190">
            {/* TITLE */}
            <motion.div variants={fadeUp} className="mb-10 border-b border-white/30 pb-6">
              <h2 className="text-[38px] font-light leading-none text-white sm:text-[48px] md:text-[60px]">
                Contact{" "}
                <span className="text-[#178BFF]">Us</span>
                <span className="text-zinc-400"> -</span>
              </h2>
            </motion.div>

            {/* FORM */}
            <motion.div variants={imageReveal} className="max-h-none rounded-sm bg-black/45 px-5 py-5 backdrop-blur-sm sm:px-8 sm:py-6 lg:max-h-130">
              <h3 className="mb-5 text-[24px] font-medium text-white md:text-[28px]">
                Send Message
              </h3>

              <div className="space-y-4">
                <div>
                  <label htmlFor="contact-name" className="mb-2 block text-sm text-zinc-300">
                    Name
                  </label>

                  <input
                    id="contact-name"
                    type="text"
                    placeholder="Your name"
                    value={name ?? ""}
                    onChange={(e) => setName(e.target.value)}
                    className="
                      h-12.5
                      w-full
                      border
                      border-white/10
                      bg-[#3A3A3A]
                      px-3
                      outline-none
                    "
                  />
                </div>

                <div>
                  <label htmlFor="contact-phone" className="mb-2 block text-sm text-zinc-300">
                    Number
                  </label>

                  <input
                    id="contact-phone"
                    type="text"
                    placeholder="Your phone number"
                    value={phone ?? ""}
                    onChange={(e) => setPhone(e.target.value)}
                    className="
                      h-12.5
                      w-full
                      border
                      border-white/10
                      bg-[#3A3A3A]
                      px-3
                      outline-none
                    "
                  />
                </div>

                <div>
                  <label htmlFor="contact-message" className="mb-2 block text-sm text-zinc-300">
                    Message
                  </label>

                  <textarea
                    id="contact-message"
                    placeholder="Your message"
                    value={message ?? ""}
                    onChange={(e) => setMessage(e.target.value)}
                    className="
                      h-27.5
                      w-full
                      resize-none
                      border
                      border-white/10
                      bg-[#3A3A3A]
                      p-3
                      outline-none
                    "
                  />
                </div>

                <button
                  type="button"
                  onClick={handleSend}
                  className="
                    h-10.5
                    w-full
                    bg-[#2E2E2E]
                    text-white
                    transition
                    hover:bg-[#178BFF]
                  "
                >
                  Send Message via WhatsApp
                </button>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </motion.section>
  );
}
