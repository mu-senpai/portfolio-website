"use client";
import emailjs from "@emailjs/browser";
import { zodResolver } from "@hookform/resolvers/zod";
import { motion } from "framer-motion";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { MdEmail, MdLocationOn, MdPhone } from "react-icons/md";
import { contactSchema, type ContactFormSchema } from "@/schemas/contact";
import type { ContactInfo, SubmitStatus } from "@/types";

const contactInfo: ContactInfo[] = [
  { icon: <MdLocationOn size={50} />, text: "Dhaka, Bangladesh", label: "Location" },
  { icon: <MdPhone size={50} />, text: "+880-1805-137-386", label: "Phone" },
  { icon: <MdEmail size={50} />, text: "abdullamuhit.dev@gmail.com", label: "Email" },
];

export default function ContactSection() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<SubmitStatus>(null);
  const { register, handleSubmit, formState: { errors }, reset } = useForm<ContactFormSchema>({ resolver: zodResolver(contactSchema) });

  const onSubmit = async (data: ContactFormSchema) => {
    setIsSubmitting(true); setSubmitStatus(null);
    try {
      await emailjs.send(process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID ?? "", process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID ?? "", { from_name: data.name, from_email: data.email, phone: data.phone || "Not provided", subject: data.subject, message: data.message }, process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY ?? "");
      setSubmitStatus("success"); reset(); setTimeout(() => setSubmitStatus(null), 5000);
    } catch (e) { console.error("EmailJS Error:", e); setSubmitStatus("error"); setTimeout(() => setSubmitStatus(null), 5000); } finally { setIsSubmitting(false); }
  };

  const inputClass = (err: boolean) => `input input-bordered w-full bg-gray-900 border-gray-700 text-gray-300 placeholder:text-gray-500 focus:border-blue-500 focus:outline-none transition-all duration-300 ${err ? "border-red-500" : ""}`;

  return (
    <div className="w-[90%] mx-auto flex flex-col items-center py-10 sm:py-14 lg:py-16 2xl:py-20">
      <motion.div initial={{ opacity: 0, y: -30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.8 }} className="flex flex-col items-center mb-10 sm:mb-12 xl:mb-16 2xl:mb-20">
        <motion.div initial={{ scale: 0 }} whileInView={{ scale: 1 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: 0.2 }} className="badge bg-blue-500 border-blue-500 text-white badge-sm sm:badge-md 2xl:badge-lg mb-2 sm:mb-3 xl:mb-4 2xl:mb-5">Let&apos;s Talk</motion.div>
        <h2 className="text-2xl sm:text-3xl xl:text-4xl 2xl:text-5xl font-semibold text-center">Contact Me</h2>
      </motion.div>
      <div className="w-full mx-auto flex flex-col lg:flex-row justify-between gap-8 lg:gap-12">
        <div className="flex flex-col gap-6 lg:gap-7 lg:w-[30%]">
          {contactInfo.map((c, i) => (
            <motion.div key={c.label} initial={{ opacity: 0, x: -15 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, delay: i * 0.15 }} whileHover={{ scale: 1.05 }} className="flex flex-col items-center gap-4 p-6 rounded-2xl bg-gradient-to-br from-gray-800 to-gray-900 shadow-[6px_6px_12px_#1e293b,-6px_-6px_12px_#2a3b50] hover:shadow-[8px_8px_16px_#1e293b,-8px_-8px_16px_#2a3b50] border border-gray-800 hover:border-gray-700 transition-all duration-300">
              <motion.span whileHover={{ scale: 1.1, rotate: 5 }} className="text-blue-500">{c.icon}</motion.span>
              <div className="text-center"><p className="text-xs text-gray-500 uppercase tracking-wider mb-1">{c.label}</p><p className="text-gray-300 font-medium">{c.text}</p></div>
            </motion.div>
          ))}
        </div>
        <motion.div initial={{ opacity: 0, x: 15 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.7 }} className="lg:w-[65%] p-6 sm:p-8 rounded-2xl bg-gradient-to-br from-gray-800 to-gray-900 shadow-[6px_6px_12px_#1e293b,-6px_-6px_12px_#2a3b50] border border-gray-800">
          <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="flex flex-col gap-2"><input {...register("name")} type="text" placeholder="Enter Your Name *" className={inputClass(!!errors.name)} />{errors.name && <motion.p initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} className="text-red-400 text-xs">{errors.name.message}</motion.p>}</div>
              <div className="flex flex-col gap-2"><input {...register("phone")} type="text" placeholder="Enter Your Phone (Optional)" className={inputClass(!!errors.phone)} />{errors.phone && <motion.p initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} className="text-red-400 text-xs">{errors.phone.message}</motion.p>}</div>
            </div>
            <div className="flex flex-col gap-2"><input {...register("email")} type="email" placeholder="Enter Your Email *" className={inputClass(!!errors.email)} />{errors.email && <motion.p initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} className="text-red-400 text-xs">{errors.email.message}</motion.p>}</div>
            <div className="flex flex-col gap-2"><input {...register("subject")} type="text" placeholder="Enter Your Subject *" className={inputClass(!!errors.subject)} />{errors.subject && <motion.p initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} className="text-red-400 text-xs">{errors.subject.message}</motion.p>}</div>
            <div className="flex flex-col gap-2"><textarea {...register("message")} placeholder="Type Your Message *" rows={6} className={`textarea textarea-bordered resize-none w-full bg-gray-900 border-gray-700 text-gray-300 placeholder:text-gray-500 focus:border-blue-500 focus:outline-none transition-all duration-300 ${errors.message ? "border-red-500" : ""}`} />{errors.message && <motion.p initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} className="text-red-400 text-xs">{errors.message.message}</motion.p>}</div>
            <motion.button whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} type="submit" disabled={isSubmitting} className={`btn w-full transition-all duration-300 ${isSubmitting ? "bg-gray-700 cursor-not-allowed" : "bg-blue-500 hover:bg-white hover:text-blue-500"} text-white border-none`}>{isSubmitting ? <span className="flex items-center gap-2"><span className="loading loading-spinner loading-sm" />Sending...</span> : "Send Message"}</motion.button>
            {submitStatus === "success" && <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} className="flex items-center justify-center gap-2 p-4 rounded-xl bg-green-500/10 border border-green-500/30 text-green-400"><svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" /></svg><span className="font-medium">Message sent successfully! I&apos;ll get back to you soon.</span></motion.div>}
            {submitStatus === "error" && <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} className="flex items-center justify-center gap-2 p-4 rounded-xl bg-red-500/10 border border-red-500/30 text-red-400"><svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" /></svg><span className="font-medium">Failed to send message. Please try again.</span></motion.div>}
          </form>
        </motion.div>
      </div>
    </div>
  );
}
