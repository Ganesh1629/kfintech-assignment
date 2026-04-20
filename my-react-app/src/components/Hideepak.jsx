import React from "react";

function Hideepak() {
  const sectionStyle = {
    display: "flex",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: "60px",
    marginBottom: "100px", // Prathi section madhya gap
  };

  const textContainerStyle = {
    flex: "1.5",
    textAlign: "left",
  };

  const imageContainerStyle = {
    flex: "1",
    display: "flex",
    justifyContent: "center",
  };

  const headingStyle = {
    color: "#00d1ff",
    fontSize: "2rem",
    marginBottom: "20px",
    fontWeight: "600",
  };

  const paragraphStyle = {
    color: "#b0b0b0",
    lineHeight: "1.8",
    fontSize: "1.1rem",
    textAlign: "justify", // Screenshot lo unnatte neat ga vuntundhi
  };

  const imgStyle = {
    width: "100%",
    maxWidth: "400px",
    height: "auto",
  };

  return (
    <div
      style={{
        background: "black",
        color: "white",
        minHeight: "100vh",
        padding: "80px 10%",
        fontFamily: "sans-serif",
      }}
    >
      {/* SECTION 1: Text Left, Image Right */}
      <div style={sectionStyle}>
        <div style={textContainerStyle}>
          <h2 style={headingStyle}>Secure Hyperscale Platform</h2>
          <p style={paragraphStyle}>
            KFintech's asset management platforms are the leading investor and
            Issuer servicing platforms. Our platforms are highly resilient,
            secure and scalable even as they are built on mobile-first micro
            services architecture driven and cloud-ready frameworks. KFintech
            has country specific platforms for asset classes of Mutual Funds,
            ETFs, Alternatives and Pensions for investor servicing & equities
            and bonds for issuer servicing. KFintech platforms and data are
            hosted in Tier IV data centers.
          </p>
        </div>
        <div style={imageContainerStyle}>
          <img
            src="https://kfintech.com/new-assets/images/logo-shape.svg"
            alt="Logo"
            style={imgStyle}
          />
        </div>
      </div>

      {/* SECTION 2: Image Left, Text Right (Zig-Zag) */}
      <div style={{ ...sectionStyle, flexDirection: "row-reverse" }}>
        <div style={textContainerStyle}>
          <h2 style={headingStyle}>XAAS - Everything as a Service</h2>
          <p style={paragraphStyle}>
            KFintech’s vision is to be the most preferred and proactive
            solutions provider for investment managers and intermediaries
            enabling differentiated growth. Leveraging software and services
            model, KFintech delivers to all the services an asset manager needs
            – Fund accounting & administration, Investor servicing (Transfer
            Agency), Digital stack (mobility, analytics, social & cloud for
            infrastructure), CRM solution, Compliance, physical infrastructure
            (branches) amongst others.
          </p>
        </div>
        <div style={imageContainerStyle}>
          <img
            src="https://kfintech.com/new-assets/images/logo-shape.svg"
            alt="Logo"
            style={imgStyle}
          />
        </div>
      </div>

      {/* SECTION 3: Text Left, Image Right */}
      <div style={sectionStyle}>
        <div style={textContainerStyle}>
          <h2 style={headingStyle}>Expertise of international operations</h2>
          <p style={paragraphStyle}>
            KFintech’s spectrum of services extend to other Asian economies such
            as Malaysia, Philippines, Hong Kong, Singapore in addition to being
            the market leader in India. KFintech also renders mortgage solutions
            to the American, parts of Europe and Australia. KFintech has
            developed proprietary multi geography, multi currency platforms for
            several asset classes.
          </p>
        </div>
        <div style={imageContainerStyle}>
          <img
            src="https://kfintech.com/new-assets/images/logo-shape.svg"
            alt="Logo"
            style={imgStyle}
          />
        </div>
      </div>
    </div>
  );
}

export default Hideepak;
