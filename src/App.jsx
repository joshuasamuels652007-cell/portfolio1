function App() {
  return (
    <div className="bg-slate-50 min-h-screen">

      {/* Hero Section */}
      <section className="bg-blue-950 text-white">
        <div className="max-w-6xl mx-auto px-6 py-20">

          <h1 className="text-5xl font-bold">
            Joshua Samuel S
          </h1>

          <h2 className="text-2xl text-blue-200 mt-3">
            B.Tech Information Technology Student
          </h2>

          <p className="mt-6 max-w-3xl text-gray-300 leading-7">
            Motivated and detail-oriented IT student with a strong
            foundation in programming, problem-solving, and database
            management. Eager to learn new technologies and apply my
            skills to build innovative solutions and contribute to a
            dynamic organization.
          </p>

          <div className="mt-8 flex flex-wrap gap-4">
            <a
              href="#contact"
              className="bg-white text-blue-950 px-6 py-3 rounded-lg font-semibold"
            >
              Contact Me
            </a>

            <a
              href="#projects"
              className="border border-white px-6 py-3 rounded-lg"
            >
              View Projects
            </a>
          </div>

        </div>
      </section>

      {/* About */}
      <section className="max-w-6xl mx-auto px-6 py-16">
        <h2 className="text-3xl font-bold text-blue-950 mb-6">
          About Me
        </h2>

        <p className="text-gray-700 leading-8">
          I am currently pursuing B.Tech Information Technology at
          Dhanalakshmi Srinivasan University. I have knowledge in
          C Programming, Python, HTML, CSS, JavaScript, DBMS and MySQL.
          I enjoy learning new technologies, solving problems and
          developing applications that create value.
        </p>
      </section>

      {/* Education */}
      <section className="bg-white py-16">
        <div className="max-w-6xl mx-auto px-6">

          <h2 className="text-3xl font-bold text-blue-950 mb-10">
            Education
          </h2>

          <div className="space-y-8">

            <div className="border-l-4 border-blue-900 pl-5">
              <h3 className="text-xl font-bold">
                B.Tech Information Technology
              </h3>
              <p>Dhanalakshmi Srinivasan University</p>
              <p>2024 - 2028</p>
            </div>

            <div className="border-l-4 border-blue-900 pl-5">
              <h3 className="text-xl font-bold">
                Higher Secondary (12th)
              </h3>
              <p>Vivega Matriculation Higher Secondary School</p>
              <p>Percentage: 82%</p>
            </div>

            <div className="border-l-4 border-blue-900 pl-5">
              <h3 className="text-xl font-bold">
                Secondary (10th)
              </h3>
              <p>Vivega Matriculation Higher Secondary School</p>
              <p>Percentage: 81%</p>
            </div>

          </div>

        </div>
      </section>

      {/* Skills */}
      <section className="max-w-6xl mx-auto px-6 py-16">

        <h2 className="text-3xl font-bold text-blue-950 mb-10">
          Skills
        </h2>

        <div className="grid md:grid-cols-3 gap-6">

          {[
            "C Programming",
            "Python (Basics)",
            "HTML",
            "CSS",
            "JavaScript",
            "MySQL",
            "DBMS",
            "Data Structures",
            "Problem Solving",
            "Communication",
            "Teamwork"
          ].map((skill) => (
            <div
              key={skill}
              className="bg-white shadow-md rounded-xl p-5 text-center font-medium"
            >
              {skill}
            </div>
          ))}

        </div>

      </section>

      {/* Projects */}
      <section
        id="projects"
        className="bg-slate-100 py-16"
      >
        <div className="max-w-6xl mx-auto px-6">

          <h2 className="text-3xl font-bold text-blue-950 mb-10">
            Projects
          </h2>

          <div className="grid md:grid-cols-2 gap-8">

            <div className="bg-white p-6 rounded-xl shadow-lg">
              <h3 className="text-xl font-bold mb-3">
                Student Information System
              </h3>

              <p className="text-gray-700">
                Developed a desktop application using Python and MySQL
                to store and manage student details. Implemented add,
                update, delete, search and view functionalities.
              </p>
            </div>

            <div className="bg-white p-6 rounded-xl shadow-lg">
              <h3 className="text-xl font-bold mb-3">
                Personal Portfolio Website
              </h3>

              <p className="text-gray-700">
                Created a personal portfolio website using HTML, CSS
                and JavaScript to showcase skills, projects and
                contact information.
              </p>
            </div>

          </div>

        </div>
      </section>

      {/* Achievements */}
      <section className="max-w-6xl mx-auto px-6 py-16">

        <h2 className="text-3xl font-bold text-blue-950 mb-10">
          Achievements
        </h2>

        <ul className="space-y-4 text-lg">
          <li>✔ Participated in technical events and coding competitions.</li>
          <li>✔ Completed online courses on Python and Web Development.</li>
          <li>✔ Member of the college technical club.</li>
        </ul>

      </section>

      {/* Contact */}
      <section
        id="contact"
        className="bg-blue-950 text-white py-16"
      >
        <div className="max-w-6xl mx-auto px-6">

          <h2 className="text-3xl font-bold mb-8">
            Contact Information
          </h2>

          <div className="space-y-4 text-lg">
            <p>📞 +91 8148398108</p>
            <p>📧 joshuasamuels652007@gmail.com</p>
            <p>📍 pudukkottai, Tamil Nadu, India</p>
            <p>🔗 linkedin.com/in/joshua-samuel-s</p>
          </div>

        </div>
      </section>

      {/* Footer */}
      <footer className="bg-black text-white text-center py-5">
        © 2026 Joshua Samuel S | Portfolio Website
      </footer>

    </div>
  );
}

export default App;