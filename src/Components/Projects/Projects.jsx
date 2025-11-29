import "bootstrap/dist/css/bootstrap.min.css";
import "./Projects.css";

export default function Projects() {
  const projectList = [
    {
      title: "Portfolio Website",
      description: "Personal portfolio built with React, showcasing my skills and projects in front-end development.",
      image: "/Images/portoflio web site.png",
      live: "https://portfolio-react-eta-nine.vercel.app/",
      github: "https://github.com/shorouk1912/My-portfolio.git",
    },
    {
      title: "Calculator",
      description: "A functional web-based calculator application, demonstrating proficiency in basic JavaScript logic and UI implementation",
      image: "/Images/Calculator.png",
      live: "https://code-alpha-calculator-neon.vercel.app/",
      github: "https://github.com/shorouk1912/CodeAlpha_Calculator",
    },
    {
      title: "image-gallery",
      description: "An interactive image gallery application, featuring dynamic loading and display of images, built with modern web technologies",
      image: "/Images/Gallery.png",
      live: "https://code-alpha-image-gallery-rust.vercel.app/",
      github: "https://github.com/shorouk1912/CodeAlpha_ImageGallery",
    },
    {
      title: "bremer-resturant",
      description: "A responsive landing page for a restaurant, designed to showcase the menu and ambiance with a clean, modern user interface.",
      image: "/Images/Bremer Restaurant.png",
      live: "https://bremer-resturant.vercel.app/",
      github: "https://github.com/shorouk1912/Bremer-Resturant",
    },
    {
      title: "simple-system",
      description: "A basic system interface, likely for data entry or management, demonstrating fundamental CRUD (Create, Read, Update, Delete) concepts",
      image: "/Images/simple system.jpg",
      live: "https://simple-system-hdzq.vercel.app/",
      github: "https://github.com/shorouk1912/Simple-System",
    },
    {
      title: "Continuous Charity for My Dad",
      description: "A dedicated website for a continuous charity project, designed for simplicity and clear communication of the cause.",
      image: "/Images/Continuous Charity.jpg",
      live: "https://baba-tau.vercel.app/",
      github: "https://github.com/shorouk1912/Baba",
    },
    {
      title: "simple-error-page",
      description: "A custom-designed, user-friendly error page (e.g., 404 page) to enhance the user experience on a website.",
      image: "/Images/simple error page.jpg",
      live: "https://simple-error-page.vercel.app/",
      github: "https://github.com/shorouk1912/Simple-Error-page",
    },
    {
      title: "Weather App",
      description: "A weather application that fetches and displays real-time weather data, demonstrating API integration and state management",
      image: "/Images/weather app.jpg",
      live: "https://weather-app-n23p.vercel.app/",
      github: "https://github.com/shorouk1912/Weather-app",
    },
  ];

  return (
    <section className="py-5 bg-white px-3 m-3" id="projects">
      <div className="container position-relative">
        <h2 className="text-center mb-5 fw-bold project-title">My Projects</h2>

        <div
          id="projectCarousel"
          className="carousel slide"
          data-bs-ride="carousel"
        >
          <div className="carousel-inner">
            {projectList.map((project, index) => (
              <div
                className={`carousel-item ${index === 0 ? "active" : ""}`}
                key={index}
              >
                <div className="row g-4 align-items-center justify-content-center text-center text-md-start flex-column flex-md-row">
                  <div className="col-12 col-md-6">
                    <img
                      src={project.image}
                      className="img-fluid rounded shadow"
                      alt={project.title}
                      style={{
                        maxHeight: "350px",
                        objectFit: "cover",
                        width: "100%",
                      }}
                    />
                  </div>
                  <div className="col-12 col-md-6">
                    <h3 className="fw-bold project-heading mb-3">
                      {project.title}
                    </h3>
                    <p>{project.description}</p>
                    <div className="d-flex flex-wrap gap-2 mt-2">
                      <a
                        href={project.live}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn btn-success"
                      >
                        <i className="fas fa-globe me-2"></i> View Live
                      </a>
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn btn-dark"
                      >
                        <i className="fab fa-github me-2"></i> View Code
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Controls */}
          <button
            className="carousel-control-prev custom-arrow"
            type="button"
            data-bs-target="#projectCarousel"
            data-bs-slide="prev"
          >
            <span className="carousel-control-prev-icon arrow-pink"></span>
          </button>
          <button
            className="carousel-control-next custom-arrow"
            type="button"
            data-bs-target="#projectCarousel"
            data-bs-slide="next"
          >
            <span className="carousel-control-next-icon arrow-pink"></span>
          </button>
        </div>
      </div>
    </section>
  );
}
