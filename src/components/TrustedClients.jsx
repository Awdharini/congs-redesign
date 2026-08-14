import "./TrustedClients.css";

function TrustedClients() {
  const clients = [
    "CLIENT 01",
    "CLIENT 02",
    "CLIENT 03",
    "CLIENT 04",
    "CLIENT 05",
  ];

  return (
    <section className="trusted">
      <div className="container">
        <div className="trusted-heading">
          <span>TRUSTED BY</span>
          <h2>Businesses that think big.</h2>
        </div>

        <div className="client-logos">
          {clients.map((client, index) => (
            <div className="client-logo" key={index}>
              {client}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default TrustedClients;
