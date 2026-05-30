import PageHeader from "../components/PageHeader";

const packages = [
  { name: "Classic Paris Tour", duration: "3 Days", price: "$450" },
  { name: "Romantic Paris Escape", duration: "5 Days", price: "$780" },
  { name: "Paris Museum Package", duration: "4 Days", price: "$620" },
  { name: "Luxury Paris Holiday", duration: "7 Days", price: "$1,150" },
];

function Packages() {
  return (
    <>
      <PageHeader
        title="Travel Packages"
        tagline="Choose a package that matches your travel plans."
      />

      <div className="content">
        <div className="section-box">
          <h2>Available Packages</h2>
          <table className="package-table">
            <thead>
              <tr>
                <th>Package Name</th>
                <th>Duration</th>
                <th>Price</th>
              </tr>
            </thead>
            <tbody>
              {packages.map((item) => (
                <tr key={item.name}>
                  <td>{item.name}</td>
                  <td>{item.duration}</td>
                  <td>{item.price}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
}

export default Packages;
