"use client";

import { useState } from "react";
import Link from "next/link";

const MAP_EMBED =
  "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3670.2!2d72.5054!3d23.0486!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x395e848aba5f7c29%3A0xab6cdcdc7b56c729!2sJG%20University!5e0!3m2!1sen!2sin!4v1715000000000";

const initialForm = {
  fullName: "",
  email: "",
  contactNumber: "",
  city: "",
  message: "",
};

const validators = {
  fullName: (v) => v.trim().length >= 2,
  email: (v) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim()),
  contactNumber: (v) => /^[\d\s+\-()]{10,}$/.test(v.trim()),
  city: (v) => v.trim().length >= 2,
  message: (v) => v.trim().length >= 10,
};

const errorMessages = {
  fullName: "Please Enter Full Name",
  email: "Please Enter Valid Email",
  contactNumber: "Please Enter Contact Number",
  city: "Please Enter City",
  message: "Please Enter Your Message",
};

const formFields = [
  { name: "fullName", type: "text", placeholder: "Full Name" },
  { name: "email", type: "email", placeholder: "Email" },
  { name: "contactNumber", type: "tel", placeholder: "Contact Number" },
  { name: "city", type: "text", placeholder: "City" },
];

export default function Contact() {
  const [form, setForm] = useState(initialForm);
  const [touched, setTouched] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const showError = (field) =>
    (touched[field] || submitted) && !validators[field](form[field]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleBlur = (e) => {
    setTouched((prev) => ({ ...prev, [e.target.name]: true }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    const invalid = Object.keys(validators).some(
      (key) => !validators[key](form[key])
    );
    if (!invalid) {
      setForm(initialForm);
      setTouched({});
      setSubmitted(false);
    }
  };

  return (
    <section id="contact" className="bg-white">
      <div className="relative h-40 overflow-hidden md:h-48">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=1600&q=80')",
          }}
        />
        <div className="absolute inset-0 bg-white/40 backdrop-blur-md" />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent to-white" />
      </div>

      <div className="px-[5%] pb-20">
        <h2 className="mb-10 text-3xl font-bold text-gray-900 md:text-4xl">
          Contact Information
        </h2>

        <div className="mb-16 grid grid-cols-1 items-start gap-10 lg:grid-cols-2 lg:gap-14">
          <ul className="flex flex-col gap-8">
            <li className="flex gap-4">
              <span className="text-xl text-pink-600" aria-hidden>
                📍
              </span>
              <div>
                <p className="font-bold text-gray-900">Main Campus</p>
                <p className="mt-1 text-[0.95rem] leading-relaxed text-gray-700">
                  ASIA Campus, Drive In Rd, Thaltej, Ahmedabad-380054, Gujarat,
                  India.
                </p>
              </div>
            </li>
            <li className="flex gap-4">
              <span className="text-xl text-pink-600" aria-hidden>
                ✉️
              </span>
              <div>
                <p className="font-bold text-gray-900">Email</p>
                <p className="mt-2 flex flex-col gap-1">
                  <Link
                    href="mailto:connect@jguni.in"
                    className="text-blue-600 hover:underline"
                  >
                    connect@jguni.in
                  </Link>
                  <Link
                    href="mailto:admission@jguni.in"
                    className="text-blue-600 hover:underline"
                  >
                    admission@jguni.in
                  </Link>
                </p>
              </div>
            </li>
            <li className="flex gap-4">
              <span className="text-xl text-pink-600" aria-hidden>
                📞
              </span>
              <div>
                <p className="font-bold text-gray-900">Phone</p>
                <Link
                  href="tel:+917567756758"
                  className="mt-2 inline-block text-blue-600 hover:underline"
                >
                  +91 7567 7567 58/59
                </Link>
              </div>
            </li>
          </ul>

          <div className="overflow-hidden rounded-lg border border-gray-200 shadow-md">
            <iframe
              title="JG University on Google Maps"
              src={MAP_EMBED}
              className="h-[320px] w-full md:h-[380px]"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          </div>
        </div>

        <h2 className="mb-8 text-3xl font-bold text-gray-900 md:text-4xl">
          Get in Touch
        </h2>

        <form onSubmit={handleSubmit} className="max-w-4xl" noValidate>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {formFields.map((field) => (
              <div key={field.name}>
                <label htmlFor={field.name} className="sr-only">
                  {field.placeholder}
                </label>
                <input
                  id={field.name}
                  name={field.name}
                  type={field.type}
                  placeholder={field.placeholder}
                  value={form[field.name]}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  className="w-full rounded-md border border-gray-300 px-4 py-3 text-gray-800 outline-none placeholder:text-gray-400 focus:border-pink-500"
                />
                <p
                  className={`mt-1.5 text-sm ${
                    showError(field.name) ? "text-gray-900" : "text-gray-500"
                  }`}
                >
                  {errorMessages[field.name]}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-6">
            <label htmlFor="message" className="sr-only">
              Message
            </label>
            <textarea
              id="message"
              name="message"
              rows={6}
              placeholder="Write your message here"
              value={form.message}
              onChange={handleChange}
              onBlur={handleBlur}
              className="w-full resize-y rounded-md border border-gray-300 px-4 py-3 text-gray-800 outline-none placeholder:text-gray-400 focus:border-pink-500"
            />
            <p
              className={`mt-1.5 text-sm ${
                showError("message") ? "text-gray-900" : "text-gray-500"
              }`}
            >
              {errorMessages.message}
            </p>
          </div>

          <button
            type="submit"
            className="mt-8 rounded-md bg-pink-600 px-10 py-3 font-semibold text-white transition-colors hover:bg-pink-700"
          >
            Submit
          </button>
        </form>
      </div>
    </section>
  );
}
