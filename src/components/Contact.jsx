import { useState } from "react";
import { FaEnvelope, FaGithub, FaLinkedin } from "react-icons/fa";

export default function Contact() {
    const [success, setSuccess] = useState(false);
    const [name, setName] = useState("");

    const handleSubmit = (e) => {
        e.preventDefault();
        setSuccess(true);

        setTimeout(() => {
            setSuccess(false);
        }, 3000);

        e.target.reset();
    };

    return (
        <section id="contact" className="py-28 fade-in"
            style={{ background: "var(--surface)", color: "var(--text)" }}
        >
            <div className="container-max text-center">
                <h2 className="text-3xl md:text-4xl font-semibold text-[color:var(--accent)] mb-4">
                    Let’s Connect
                </h2>

                <p className="text-[color:var(--muted)] max-w-xl mx-auto mb-14">
                    Have a project or want to collaborate? Drop a message below or reach me
                    through my socials!
                </p>

                <div className="flex flex-col items-center gap-10">
                    <form
                        onSubmit={handleSubmit}
                        className="w-full max-w-[420px] bg-white/5 backdrop-blur-md border border-white/10 rounded-xl p-8 flex flex-col gap-5"
                    >
                        <input
                            type="text"
                            placeholder="Your name"
                            required
                            onChange={(e) => setName(e.target.value)}
                            className="bg-[#1a1a1a] text-white px-4 py-3 rounded-md outline-none"
                        />

                        <input
                            type="email"
                            placeholder="Your Email"
                            required
                            className="bg-[#1a1a1a] text-white px-4 py-3 rounded-md outline-none"
                        />

                        <textarea
                            rows="4"
                            placeholder="Your Message"
                            required
                            className="bg-[#1a1a1a] text-white px-4 py-3 rounded-md outline-none resize-none"
                        />

                        <button
                            type="submit"
                            className="mt-4 px-8 py-3 bg-[color:var(--accent)] text-black font-semibold rounded-md hover:bg-[color:var(--accentHover)] transition"
                        >
                            Send Message
                        </button>
                    </form>

                    {success && (
                        <p className="text-[color:var(--accent)] font-medium">
                            Thank you {name}, your message has been sent successfully!
                        </p>
                    )}

                    <div className="flex gap-8 text-2xl">
                        <a href="mailto:kmd098615@gmail.com" className="hover:text-[color:var(--accent)]">
                            <FaEnvelope />
                        </a>
                        <a href="https://github.com/MrMudassir02" target="_blank" className="hover:text-[color:var(--accent)]">
                            <FaGithub />
                        </a>
                        <a href="https://www.linkedin.com/in/mr-mudassir-a11a40221/" target="_blank" className="hover:text-[color:var(--accent)]">
                            <FaLinkedin />
                        </a>
                    </div>
                </div>
            </div>
        </section>
    );
}
