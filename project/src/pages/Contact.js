import PageHeader from "../components/PageHeader";

function Contact() {
  const handleSubmit = (event) => {
    event.preventDefault();
    alert("Form submitted successfully!");
  };

  return (
    <>
      <PageHeader
        title="Contact Us"
        tagline="Send us your details and preferred package."
      />

      <div className="content">
        <div className="section-box">
          <h2>Booking Form</h2>
          <form className="contact-form" onSubmit={handleSubmit}>
            <div className="form-row">
              <label htmlFor="name">Name</label>
              <input type="text" id="name" name="name" placeholder="Enter your name" />
            </div>

            <div className="form-row">
              <label htmlFor="email">Email</label>
              <input type="email" id="email" name="email" placeholder="Enter your email" />
            </div>

            <div className="form-row">
              <label htmlFor="phone">Phone</label>
              <input type="tel" id="phone" name="phone" placeholder="Enter your phone number" />
            </div>

            <div className="form-row">
              <label htmlFor="package">Select Package</label>
              <select id="package" name="package" defaultValue="classic">
                <option value="classic">Classic Paris Tour</option>
                <option value="romantic">Romantic Paris Escape</option>
                <option value="museum">Paris Museum Package</option>
                <option value="luxury">Luxury Paris Holiday</option>
              </select>
            </div>

            <div className="form-row">
              <label htmlFor="comments">Comments</label>
              <textarea id="comments" name="comments" rows="5" placeholder="Write your comments"></textarea>
            </div>

            <div className="button-row">
              <input type="submit" value="Submit" />
              <input type="reset" value="Reset" />
            </div>
          </form>
        </div>
      </div>
    </>
  );
}

export default Contact;
