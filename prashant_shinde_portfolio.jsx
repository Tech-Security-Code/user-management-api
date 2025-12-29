import React from "react";

const LINKEDIN_URL = "https://www.linkedin.com/in/your-linkedin";
const GITHUB_URL = "https://github.com/your-github";
const RESUME_URL = "/Prashant_Shinde_Technical_Support_Analyst.pdf"; 

export default function Portfolio() {
  return (
    <div className="min-h-screen bg-gray-50 text-gray-900 antialiased">
      <header className="bg-white shadow-sm">
        <div className="max-w-5xl mx-auto px-6 py-6 flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-extrabold">Prashant Shinde</h1>
            <p className="text-sm text-gray-600">Java Full Stack Developer • Pune, India</p>
          </div>
          <div className="flex gap-3 items-center">
            <a href={RESUME_URL} download className="inline-block px-4 py-2 border rounded-md text-sm font-medium hover:bg-gray-100">Download Resume</a>
            <a href={LINKEDIN_URL} target="_blank" rel="noreferrer" className="text-sm underline">LinkedIn</a>
            <a href={GITHUB_URL} target="_blank" rel="noreferrer" className="text-sm underline">GitHub</a>
          </div>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-6 py-12 grid gap-12">
        { }
        <section className="bg-gradient-to-r from-sky-50 to-white rounded-2xl p-8 shadow-sm grid md:grid-cols-3 gap-6 items-center">
          <div className="md:col-span-2">
            <h2 className="text-3xl font-bold mb-2">Open to Work — Software Developer</h2>
            <p className="text-gray-700 mb-4">Hi, I'm <strong>Prashant</strong> — a motivated Java Full Stack developer with hands-on experience in Java, Spring Boot, Hibernate, MySQL and React.js. I love building clean, maintainable code and solving real-world problems.</p>

            <div className="grid sm:grid-cols-2 gap-3">
              <div className="p-4 rounded-lg border">
                <h3 className="font-semibold">Core Skills</h3>
                <p className="text-sm text-gray-600 mt-1">Java • Spring Boot • Hibernate • MySQL • React.js • REST APIs</p>
              </div>
              <div className="p-4 rounded-lg border">
                <h3 className="font-semibold">Contact</h3>
                <p className="text-sm text-gray-600 mt-1">Pimpri, Pune • +91 8830967453 • <a href="mailto:shindeprashant1812@gmail.com" className="underline">shindeprashant1812@gmail.com</a></p>
              </div>
            </div>

            <div className="mt-6 flex gap-3">
              <a href={RESUME_URL} download className="px-4 py-2 bg-sky-600 text-white rounded-md shadow-sm">Get Resume</a>
              <a href={LINKEDIN_URL} target="_blank" rel="noreferrer" className="px-4 py-2 border rounded-md">Message</a>
            </div>
          </div>

          <div className="flex justify-center md:justify-end">
            { }
            <div className="w-36 h-36 rounded-full bg-gradient-to-br from-sky-200 to-sky-400 flex items-center justify-center text-3xl font-bold text-white">PS</div>
          </div>
        </section>

        { }
        <section className="grid md:grid-cols-3 gap-6">
          <div className="md:col-span-2 bg-white rounded-2xl p-6 shadow-sm">
            <h3 className="text-xl font-semibold mb-3">About Me</h3>
            <p className="text-gray-700">I completed B.Sc. in Information Technology (KBCNMU, Jalgaon) and have internship experience building full-stack modules using WordPress, React, Node and MongoDB. I enjoy writing clean code, working in teams and learning modern tools and frameworks. Currently open to roles where I can contribute, learn and grow.</p>

            <div className="mt-4 grid sm:grid-cols-2 gap-3">
              <div>
                <h4 className="font-medium">Internship</h4>
                <p className="text-sm text-gray-600">Corefinexpert Global Tech Pvt. Ltd., Pune (Feb 2024 – Aug 2024) — Best Intern of the Month</p>
              </div>
              <div>
                <h4 className="font-medium">Education</h4>
                <p className="text-sm text-gray-600">B.Sc. Information Technology — KBCNMU (2019–2022) | CGPA: 7.61</p>
              </div>
            </div>
          </div>

          <aside className="bg-white rounded-2xl p-6 shadow-sm">
            <h3 className="text-lg font-semibold mb-3">Technical Skills</h3>
            <ul className="grid gap-2 text-sm text-gray-700">
              <li>Java (Core, OOPs, Collections)</li>
              <li>Spring Boot | Hibernate | JDBC</li>
              <li>React.js | JavaScript | HTML | CSS</li>
              <li>MySQL | MongoDB</li>
              <li>Postman | Git | VS Code</li>
            </ul>
          </aside>
        </section>

        { }
        <section className="bg-white rounded-2xl p-6 shadow-sm">
          <h3 className="text-xl font-semibold mb-4">Projects</h3>
          <div className="grid md:grid-cols-3 gap-4">
            <article className="p-4 border rounded-lg">
              <h4 className="font-semibold">Bank Management System</h4>
              <p className="text-sm text-gray-600 mt-2">Desktop app using Java, Swing and MySQL. Implemented account management, transactions and history tracking.</p>
            </article>
            <article className="p-4 border rounded-lg">
              <h4 className="font-semibold">Student Management System</h4>
              <p className="text-sm text-gray-600 mt-2">CRUD operations, search filters and input validation using Java and MySQL.</p>
            </article>
            <article className="p-4 border rounded-lg">
              <h4 className="font-semibold">Investor–Financial Expert Platform</h4>
              <p className="text-sm text-gray-600 mt-2">Internship project: WordPress + React + Next.js + Node + MongoDB — login, dashboard and appointment features.</p>
            </article>
          </div>
        </section>

        { }
        <section className="grid md:grid-cols-2 gap-6">
          <div className="bg-white rounded-2xl p-6 shadow-sm">
            <h3 className="text-lg font-semibold mb-3">Achievements</h3>
            <ul className="text-sm text-gray-700">
              <li>Best Intern of the Month — Corefinexpert (June 2024)</li>
              <li>Team Lead for 5-member Java project</li>
              <li>Yoga Quiz Participant — 8th International Yoga Day (NSS)</li>
            </ul>
          </div>
          <div className="bg-white rounded-2xl p-6 shadow-sm">
            <h3 className="text-lg font-semibold mb-3">Certifications</h3>
            <ul className="text-sm text-gray-700">
              <li>Java Full Stack Developer — QSpiders (Dec 2023)</li>
              <li>JavaScript for Beginners (Mar 2025)</li>
              <li>SEO Optimization Project (Improved traffic by 30%)</li>
            </ul>
          </div>
        </section>

        { }
        <section className="bg-white rounded-2xl p-6 shadow-sm">
          <h3 className="text-xl font-semibold mb-3">Get in touch</h3>
          <p className="text-gray-700 text-sm">I'm actively looking for new opportunities. Feel free to reach out via email or LinkedIn — I'll respond quickly.</p>

          <div className="mt-4 grid sm:grid-cols-2 gap-4">
            <div className="p-4 border rounded-lg">
              <p className="text-sm font-medium">Email</p>
              <a href="mailto:shindeprashant1812@gmail.com" className="text-sm text-gray-600 underline">shindeprashant1812@gmail.com</a>
            </div>
            <div className="p-4 border rounded-lg">
              <p className="text-sm font-medium">Phone</p>
              <p className="text-sm text-gray-600">+91 8830967453</p>
            </div>
          </div>
        </section>

        <footer className="text-center py-6 text-sm text-gray-500">
          © {new Date().getFullYear()} Prashant Shinde • Built with ❤️ • Pune, India
        </footer>
      </main>
    </div>
  );
}
