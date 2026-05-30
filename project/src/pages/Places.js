import PageHeader from "../components/PageHeader";
import eiffelImage from "../assets/eiffel.webp";
import louvreImage from "../assets/R.jpg";
import notreDameImage from "../assets/Notre-Dame.webp";
import champsElyseesImage from "../assets/Champs-Elysees.webp";

const places = [
  {
    image: eiffelImage,
    alt: "Eiffel Tower",
    title: "Eiffel Tower",
    description: "The Eiffel Tower is the most famous symbol of Paris and offers amazing city views.",
  },
  {
    image: louvreImage,
    alt: "Louvre Museum",
    title: "Louvre Museum",
    description: "The Louvre is one of the largest museums in the world and home to the Mona Lisa.",
  },
  {
    image: notreDameImage,
    alt: "Notre-Dame Cathedral",
    title: "Notre-Dame Cathedral",
    description: "This historic cathedral is known for its beautiful Gothic architecture and history.",
  },
  {
    image: champsElyseesImage,
    alt: "Champs-Elysees",
    title: "Champs-Elysees",
    description: "This famous avenue is perfect for walking, shopping, and enjoying the Paris atmosphere.",
  },
];

function Places() {
  return (
    <>
      <PageHeader
        title="Popular Places in Paris"
        tagline="Explore some of the city's best-known attractions."
      />

      <div className="content">
        <div className="places-grid">
          {places.map((place) => (
            <div className="place-card" key={place.title}>
              <img src={place.image} alt={place.alt} />
              <h2>{place.title}</h2>
              <p>{place.description}</p>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}

export default Places;
