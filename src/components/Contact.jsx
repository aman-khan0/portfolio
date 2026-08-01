// import React, { useRef, useState } from "react";
// import emailjs from "@emailjs/browser";

// const Contact = () => {
//   const form = useRef();
//   const [loading, setLoading] = useState(false);
//   const [status, setStatus] = useState("");

//   const sendEmail = (e) => {
//     e.preventDefault();
//     setLoading(true);
//     setStatus("");

//     emailjs
//       .sendForm(
//         import.meta.env.VITE_EMAILJS_SERVICE_ID,
//         import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
//         form.current,
//         import.meta.env.VITE_EMAILJS_PUBLIC_KEY
//       )
//       .then(
//         () => {
//           setStatus("✅ Message sent successfully!");
//           setLoading(false);
//           form.current.reset();
//         },
//         (error) => {
//           setStatus("❌ Failed to send message. " + error.text);
//           setLoading(false);
//         }
//       );
//   };

//   return (
//     <div className="m-5 md:mb-20">
//       <div className="text-white md:mt-10 md:w-[600px] md:mx-auto lg:w-[1000px]">
//         <h1 className="text-3xl md:text-5xl lg:text-6xl font-bold mb-6 text-center">
//           Got a cool <span className="text-purple-500">idea</span> that needs
//           digital implementation?
//         </h1>

//         <div className="md:text-3xl lg:text-4xl leading-relaxed space-y-4 mb-8 text-center">
//           <p>
//             Feel free to{" "}
//             <span className="text-purple-500 font-semibold">reach out</span> if
//             you have a project in mind or just want to{" "}
//             <span className="text-purple-500 font-semibold">connect</span>. I'm
//             always open to discussing new opportunities and collaborations.
//           </p>
//           <p>
//             Fill out the form with your details, and I'll get back to you as
//             soon as possible!
//           </p>
//         </div>
//       </div>
//       <div className="max-w-lg mx-auto p-6  bg-purple-550 shadow-xl rounded-2xl border border-purple-500/20 md:mt-20 ">
//         <h2 className="text-2xl font-bold mb-6 text-center text-white md:text-4xl">
//         Contact Us
//       </h2>

// <form ref={form} onSubmit={sendEmail} className="space-y-4 ">
//         <input
//           type="text"
//           name="user_name"
//           placeholder="Your Name"
//           className="w-full p-3 rounded-lg bg-gray-800 text-white border border-gray-700 placeholder-gray-400 focus:ring-2 focus:ring-purple-500 focus:outline-none"
//           required
//         />
//         <input
//           type="email"
//           name="user_email"
//           placeholder="Your Email"
//           className="w-full p-3 rounded-lg bg-gray-800 text-white border border-gray-700 placeholder-gray-400 focus:ring-2 focus:ring-purple-500 focus:outline-none"
//           required
//         />
//         <textarea
//           name="message"
//           placeholder="Your Message"
//           rows="4"
//           className="w-full p-3 rounded-lg bg-gray-800 text-white border border-gray-700 placeholder-gray-400 focus:ring-2 focus:ring-purple-500 focus:outline-none"
//           required
//         />

//         <button
//           type="submit"
//           className="w-full bg-purple-600 hover:bg-purple-700 text-white py-3 rounded-lg transition disabled:opacity-50"
//           disabled={loading}
//         >
//           {loading ? "Sending..." : "Send Message"}
//         </button>
//       </form>

//         {status && (
//           <p className="mt-4 text-center text-sm font-medium">{status}</p>
//         )}
//       </div>
//     </div>
//   );
// };

// export default Contact;
import React, { useRef } from "react";

const Contact = () => {
  const form = useRef();

  const sendWhatsApp = (e) => {
    e.preventDefault();

    const formData = new FormData(form.current);

    const name = formData.get("user_name");
    const email = formData.get("user_email");
    const message = formData.get("message");

    // Replace with your WhatsApp number
    const phoneNumber = "919953272379";

    const text = `*New Portfolio Contact*

👤 Name: ${name}
📧 Email: ${email}

💬 Message:
${message}`;

    const url = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(
      text
    )}`;

    window.open(url, "_blank");

    form.current.reset();
  };

  return (
    <div className="m-5 md:mb-20">
      <div className="text-white md:mt-10 md:w-[600px] md:mx-auto lg:w-[1000px]">
        <h1 className="text-3xl md:text-5xl lg:text-6xl font-bold mb-6 text-center">
          Got a cool <span className="text-purple-500">idea</span> that needs
          digital implementation?
        </h1>

        <div className="md:text-3xl lg:text-4xl leading-relaxed space-y-4 mb-8 text-center">
          <p>
            Feel free to{" "}
            <span className="text-purple-500 font-semibold">reach out</span> if
            you have a project in mind or just want to{" "}
            <span className="text-purple-500 font-semibold">connect</span>. I'm
            always open to discussing new opportunities and collaborations.
          </p>

          <p>
            Fill out the form with your details, and I'll get back to you as
            soon as possible!
          </p>
        </div>
      </div>

      <div className="max-w-lg mx-auto p-6 bg-purple-550 shadow-xl rounded-2xl border border-purple-500/20 md:mt-20">
        <h2 className="text-2xl font-bold mb-6 text-center text-white md:text-4xl">
          Contact Me
        </h2>

        <form ref={form} onSubmit={sendWhatsApp} className="space-y-4">
          <input
            type="text"
            name="user_name"
            placeholder="Your Name"
            className="w-full p-3 rounded-lg bg-gray-800 text-white border border-gray-700 placeholder-gray-400 focus:ring-2 focus:ring-purple-500 focus:outline-none"
            required
          />

          <input
            type="email"
            name="user_email"
            placeholder="Your Email"
            className="w-full p-3 rounded-lg bg-gray-800 text-white border border-gray-700 placeholder-gray-400 focus:ring-2 focus:ring-purple-500 focus:outline-none"
            required
          />

          <textarea
            name="message"
            placeholder="Your Message"
            rows="4"
            className="w-full p-3 rounded-lg bg-gray-800 text-white border border-gray-700 placeholder-gray-400 focus:ring-2 focus:ring-purple-500 focus:outline-none"
            required
          />

          <button
            type="submit"
            className="w-full bg-green-600 hover:bg-green-700 text-white py-3 rounded-lg transition"
          >
            Send on WhatsApp
          </button>
        </form>
      </div>
    </div>
  );
};

export default Contact;