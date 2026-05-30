import PageHeader from "../components/PageHeader";
import heroImage from "../assets/OIP.webp";

function Home() {
  return (
    <>
      <PageHeader
        id="main-title"
        title="Welcome to Paris"
        tagline="A simple travel guide to the city of lights."
      />

      <div className="content">
        <div className="hero">
          <div className="hero-text">
            <h2>Discover Paris</h2>
            <p>
              Paris is famous for its beautiful streets, historic landmarks,
              world-class museums, and charming cafes. It is a wonderful
              destination for art, culture, food, and romance.
            </p>
            <p>
              This <span className="highlight-text">Paris Travel Guide</span>{" "}
              introduces some of the most popular places and travel packages
              for visitors.
            </p>
          </div>

          <div className="hero-image">
            <img src={heroImage} alt="View of Paris" />
          </div>
        </div>

        <div className="section-box">
          <h2>Paris Highlights</h2>
          <div className="highlights">
            <div className="highlight-card">
              <h3>Famous Landmarks</h3>
              <p>Visit iconic places such as the Eiffel Tower and Arc de Triomphe.</p>
            </div>
            <div className="highlight-card">
              <h3>Art and Museums</h3>
              <p>Explore world-famous collections at the Louvre Museum and Musee d'Orsay.</p>
            </div>
            <div className="highlight-card">
              <h3>French Food</h3>
              <p>Enjoy delicious pastries, coffee, and traditional French meals in local cafes.</p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default Home;
