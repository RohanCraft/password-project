import React from "react";
import { FaInstagram, FaLinkedin, FaGithub, FaEnvelope } from "react-icons/fa";

const Contact = () => {
    return (
        <div className="min-h-screen bg-white text-gray-800 flex flex-col items-center py-10 px-4">
            {/* Page Title */}
            <h1 className="text-3xl font-bold mb-6">Contact Me</h1>
            <p className="text-center text-base mb-8 max-w-xl">
                Feel free to reach out to me through any of the platforms below. I’d love to connect with you!
            </p>

            {/* Social Media Links */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 w-full max-w-4xl">
                {/* Instagram */}
                <a
                    href="https://www.instagram.com/rohan_.sah._"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex flex-col items-center bg-gray-100 p-6 rounded-lg shadow hover:shadow-md transition"
                >
                    <FaInstagram className="text-pink-500 text-3xl mb-2" />
                    <span className="text-sm font-medium">Instagram</span>
                </a>

                {/* LinkedIn */}
                <a
                    href="https://www.linkedin.com/in/rohan-kumar-sahoo"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex flex-col items-center bg-gray-100 p-6 rounded-lg shadow hover:shadow-md transition"
                >
                    <FaLinkedin className="text-blue-600 text-3xl mb-2" />
                    <span className="text-sm font-medium">LinkedIn</span>
                </a>

                {/* GitHub */}
                <a
                    href="https://github.com/RohanCraft"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex flex-col items-center bg-gray-100 p-6 rounded-lg shadow hover:shadow-md transition"
                >
                    <FaGithub className="text-gray-800 text-3xl mb-2" />
                    <span className="text-sm font-medium">GitHub</span>
                </a>

                {/* Email */}
                <a
                    href="mailto:rohankumar9969@gmail.com"
                    className="flex flex-col items-center bg-gray-100 p-6 rounded-lg shadow hover:shadow-md transition"
                >
                    <FaEnvelope className="text-red-500 text-3xl mb-2" />
                    <span className="text-sm font-medium">Email</span>
                </a>
            </div>
        </div>
    );
};

export default Contact;