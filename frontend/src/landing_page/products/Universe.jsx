import React from "react";

function Universe() {
  return (
    <div className="container mt-5">
      <div className="row text-center">
        <h1>The Zerodha Universe</h1>
        <p className="text-muted mt-2">
          Extend your trading and investment experience even further with our
          partner platforms
        </p>

        <div className="col-4 p-3 mt-5">
          <img src="/media/images/zerodhaFundhouse.png" style={{ height: "40px", marginBottom: "15px" }} />
          <p className="text-small text-muted" style={{ fontSize: "14px" }}>
            Our asset management company that helps you save for your goals with
            simple, hassle-free direct mutual funds.
          </p>
        </div>
        <div className="col-4 p-3 mt-5">
          <img src="/media/images/sensibullLogo.svg" style={{ height: "40px", marginBottom: "15px" }} />
          <p className="text-small text-muted" style={{ fontSize: "14px" }}>
            Options trading platform that lets you create strategies, analyze
            positions, and trade in the real-time options chain.
          </p>
        </div>
        <div className="col-4 p-3 mt-5">
          <img src="/media/images/goldenpiLogo.png" style={{ height: "40px", marginBottom: "15px" }} />
          <p className="text-small text-muted" style={{ fontSize: "14px" }}>
            Investment platform for bonds and corporate debentures.
          </p>
        </div>
        <div className="col-4 p-3 mt-5">
          <img src="/media/images/streakLogo.png" style={{ height: "40px", marginBottom: "15px" }} />
          <p className="text-small text-muted" style={{ fontSize: "14px" }}>
            Systematic trading platform that allows you to create and backtest
            strategies without coding.
          </p>
        </div>
        <div className="col-4 p-3 mt-5">
          <img src="/media/images/smallcaseLogo.png" style={{ height: "40px", marginBottom: "15px" }} />
          <p className="text-small text-muted" style={{ fontSize: "14px" }}>
            Thematic investing platform that helps you invest in diversified
            portfolios of stocks or ETFs.
          </p>
        </div>
        <div className="col-4 p-3 mt-5">
          <img src="/media/images/dittoLogo.png" style={{ height: "40px", marginBottom: "15px" }} />
          <p className="text-small text-muted" style={{ fontSize: "14px" }}>
            Insurance advisory platform that helps you buy the right life and
            health insurance plans.
          </p>
        </div>
        <button
          className="p-2 btn btn-primary fs-5 mb-5 mt-5"
          style={{ width: "20%", margin: "0 auto" }}
        >
          Signup Now
        </button>
      </div>
    </div>
  );
}

export default Universe;