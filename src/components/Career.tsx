import "./styles/Career.css";

const Career = () => {
  return (
    <div className="career-section section-container">
      <div className="career-container">
        <h2>
          My career <span>&</span>
          <br /> experience
        </h2>
        <div className="career-info">
          <div className="career-timeline">
            <div className="career-dot"></div>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>App Developer</h4>
                <h5>Mypcot Infotech</h5>
              </div>
              <h3>2020</h3>
            </div>
            <p>
              Developed React Native apps with REST APIs, implemented secure authentication,
              and integrated real-time features and third-party services.
            </p>
          </div>

          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Software Developer - React JS</h4>
                <h5>Netcore Cloud</h5>
              </div>
              <h3>2024</h3>
            </div>
            <p>
              Developing scalable platforms with ReactJS, focusing on
              modular architecture, performance optimization, and responsive design.
            </p>
          </div>

          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Senior Software Engineer</h4>
                <h5>Neosoft</h5>
              </div>
              <h3>NOW</h3>
            </div>
            <p>
              Built high-performance modules, optimized rendering (2× improvement), and
              developed REST APIs with Node.js, including secure authentication and 2FA.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Career;
