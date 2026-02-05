import React from "react";

export default function Contact() {
  return (
    <section id="contact" className="py-20 bg-white">
      <div className="max-w-6xl mx-auto px-6">
        <h2 className="text-3xl font-bold text-gray-900 mb-6">Contact</h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="p-6 border rounded-2xl shadow-sm">
            <p className="text-gray-600">
              Want to build an AI solution or automate your business?
              <br />
              Send a message and I’ll respond within 24 hours.
            </p>

            <div className="mt-6">
              <p className="font-bold">Email:</p>
              <p className="text-gray-600">yourname@example.com</p>
            </div>
          </div>

          <form className="p-6 border rounded-2xl shadow-sm">
            <input
              className="w-full p-3 border rounded-lg mb-4"
              placeholder="Your Name"
            />
            <input
              className="w-full p-3 border rounded-lg mb-4"
              placeholder="Your Email"
            />
            <textarea
              className="w-full p-3 border rounded-lg mb-4"
              placeholder="Your Message"
              rows={5}
            />
            <button className="px-6 py-3 bg-blue-700 text-white rounded-xl font-semibold">
              Send Message
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
