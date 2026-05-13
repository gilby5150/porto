
import React from 'react';

const skills = [
  'ReactJS', 'Next.js', 'JavaScript', 'TypeScript', 'Java', 'Spring Boot', 'Node.js', 'HTML', 'CSS', 'Tailwind', 'Bootstrap', 'UI/UX', 'REST APIs', 'PostgreSQL',
];

const projects = [
  {
    title: 'CRM Web App',
    description: 'A modern CRM platform for managing clients and sales, built with React and Node.js.',
    image: 'https://source.unsplash.com/400x200/?crm,web',
    link: '#',
  },
  {
    title: 'School Management System',
    description: 'Comprehensive school management system with attendance, grades, and scheduling.',
    image: 'https://source.unsplash.com/400x200/?school,web',
    link: '#',
  },
  {
    title: 'Company Profile Website',
    description: 'Responsive company profile website with CMS integration.',
    image: 'https://source.unsplash.com/400x200/?company,website',
    link: '#',
  },
];

function App() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-100 via-white to-blue-200">
      {/* HERO SECTION */}
      <section className="flex flex-col items-center justify-center py-16 px-4 text-center">
        <img src="https://ui-avatars.com/api/?name=Gilby+Faqih&background=2563eb&color=fff&size=160" alt="avatar" className="w-32 h-32 rounded-full shadow-lg mb-4 border-4 border-blue-200" />
        <h1 className="text-5xl font-extrabold text-blue-700 mb-2 tracking-tight">Gilby Faqih</h1>
        <p className="text-blue-500 font-semibold mb-2 text-lg">FrontEnd Developer | Web Developer</p>
        <p className="text-gray-600 mb-4 max-w-xl mx-auto">Web Developer by day, Content Creator by night. 5+ years bridging technical IT expertise & creative digital storytelling. Passionate about innovation at the intersection of web development and digital media.</p>
        <div className="flex gap-4 justify-center mb-2">
          <a href="mailto:gilby5150@gmail.com" className="px-5 py-2 bg-blue-600 text-white rounded-full shadow hover:bg-blue-700 transition font-semibold">Email</a>
          <a href="https://www.linkedin.com/in/gilby-faqih/" target="_blank" rel="noopener noreferrer" className="px-5 py-2 bg-blue-500 text-white rounded-full shadow hover:bg-blue-600 transition font-semibold">LinkedIn</a>
          <a href="#contact" className="px-5 py-2 bg-gradient-to-r from-blue-400 to-blue-700 text-white rounded-full shadow hover:from-blue-500 hover:to-blue-800 transition font-semibold">Hire Me</a>
        </div>
      </section>

      {/* SKILLS SECTION */}
      <section className="max-w-3xl mx-auto py-8 px-4">
        <h2 className="text-2xl font-bold text-gray-800 mb-4">Skills</h2>
        <div className="flex flex-wrap gap-3 justify-center">
          {skills.map(skill => (
            <span key={skill} className="bg-blue-100 text-blue-700 px-4 py-1 rounded-full text-sm font-medium shadow-sm hover:bg-blue-200 transition">{skill}</span>
          ))}
        </div>
      </section>

      {/* PROJECTS SECTION */}
      <section className="max-w-5xl mx-auto py-12 px-4">
        <h2 className="text-2xl font-bold text-gray-800 mb-6 text-center">Featured Projects</h2>
        <div className="grid md:grid-cols-3 gap-8">
          {projects.map((project, idx) => (
            <div key={idx} className="bg-white rounded-xl shadow-lg overflow-hidden flex flex-col hover:scale-[1.03] transition">
              <img src={project.image} alt={project.title} className="h-40 w-full object-cover" />
              <div className="p-5 flex-1 flex flex-col">
                <h3 className="font-bold text-lg text-blue-700 mb-2">{project.title}</h3>
                <p className="text-gray-600 mb-4 flex-1">{project.description}</p>
                <a href={project.link} className="mt-auto inline-block px-4 py-2 bg-blue-600 text-white rounded-full font-semibold hover:bg-blue-700 transition">View Project</a>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* EXPERIENCE & EDUCATION SECTION */}
      <section className="max-w-3xl mx-auto py-10 px-4">
        <h2 className="text-2xl font-bold text-gray-800 mb-6">Experience & Education</h2>
        <div className="space-y-6">
          <div className="bg-white rounded-lg shadow p-5 flex flex-col md:flex-row md:items-center md:justify-between">
            <div>
              <h3 className="font-bold text-blue-700 text-lg">Frontend Developer - Emveep</h3>
              <p className="text-gray-600 text-sm">ReactJS, Next.js, Java, Spring Boot, Node.js, UI/UX, REST APIs, PostgreSQL</p>
              <p className="text-gray-500 text-xs">2021 - 2026 | Emveep (Sister company Walden Global Service)</p>
            </div>
            <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-xs font-semibold mt-2 md:mt-0">Active</span>
          </div>
          <div className="bg-white rounded-lg shadow p-5 flex flex-col md:flex-row md:items-center md:justify-between">
            <div>
              <h3 className="font-bold text-blue-700 text-lg">Web Developer - Padepokan Tujuh Sembilan</h3>
              <p className="text-gray-600 text-sm">HTML, Web Developer, Front End Developer, Software Testing, ReactJS</p>
              <p className="text-gray-500 text-xs">2019 - 2021</p>
            </div>
          </div>
          <div className="bg-white rounded-lg shadow p-5 flex flex-col md:flex-row md:items-center md:justify-between">
            <div>
              <h3 className="font-bold text-blue-700 text-lg">SMKN 4 Bandung</h3>
              <p className="text-gray-600 text-sm">Lulusan 2019 | Nilai rata-rata: 3.40 / 4.00</p>
            </div>
          </div>
        </div>
      </section>

      {/* CONTACT SECTION */}
      <section id="contact" className="max-w-2xl mx-auto py-12 px-4 text-center">
        <h2 className="text-2xl font-bold text-gray-800 mb-4">Contact Me</h2>
        <p className="text-gray-600 mb-6">Tertarik bekerja sama atau ingin tahu lebih lanjut? Silakan hubungi saya melalui email atau LinkedIn!</p>
        <div className="flex gap-4 justify-center">
          <a href="mailto:gilby5150@gmail.com" className="px-6 py-2 bg-blue-600 text-white rounded-full shadow hover:bg-blue-700 transition font-semibold">Email</a>
          <a href="https://www.linkedin.com/in/gilby-faqih/" target="_blank" rel="noopener noreferrer" className="px-6 py-2 bg-blue-500 text-white rounded-full shadow hover:bg-blue-600 transition font-semibold">LinkedIn</a>
        </div>
      </section>
    </div>
  );
}

export default App;
