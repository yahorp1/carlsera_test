"use client"
import DashboardHeaderTwo from "@/layouts/headers/dashboard/DashboardHeaderTwo"

const PortfolioBody = () => {
  return (
    <div className="dashboard-body">
      <div className="position-relative">
        <DashboardHeaderTwo title="Portfolio" />
        <h2 className="main-title d-block d-lg-none">Portfolio</h2>
        
        <div className="bg-white card-box border-20">
          <div className="dash-input-wrapper mb-30">
            <h4 className="dash-title-three">Investment Portfolio Management</h4>
            <p className="fs-16">Track and manage your investment portfolio with comprehensive analytics and performance insights.</p>
          </div>

          {/* Portfolio Overview */}
          <div className="row mb-40">
            <div className="col-lg-3 col-md-6 mb-20">
              <div className="portfolio-stat-card text-center p-20 border-20">
                <div className="stat-icon mb-15">
                  <i className="fa-solid fa-dollar-sign fs-30 text-success"></i>
                </div>
                <div className="stat-value fs-24 fw-600 text-dark">$1,250,000</div>
                <div className="stat-label text-muted">Total Portfolio Value</div>
                <div className="stat-change text-success mt-5">
                  <i className="fa-solid fa-arrow-up"></i> +5.2%
                </div>
              </div>
            </div>
            
            <div className="col-lg-3 col-md-6 mb-20">
              <div className="portfolio-stat-card text-center p-20 border-20">
                <div className="stat-icon mb-15">
                  <i className="fa-solid fa-chart-line fs-30 text-primary"></i>
                </div>
                <div className="stat-value fs-24 fw-600 text-dark">8.4%</div>
                <div className="stat-label text-muted">Annual Return</div>
                <div className="stat-change text-success mt-5">
                  <i className="fa-solid fa-arrow-up"></i> +1.2%
                </div>
              </div>
            </div>
          </div>

          {/* Current Investments */}
          <div className="mb-40">
            <h5 className="mb-20">Current Investments</h5>
            <div className="table-responsive">
              <table className="table">
                <thead>
                  <tr>
                    <th>Investment</th>
                    <th>Type</th>
                    <th>Initial Investment</th>
                    <th>Current Value</th>
                    <th>Return</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>
                      <div>
                        <strong>Premium Retail Portfolio</strong>
                        <br />
                        <small className="text-muted">Acquired: Jan 2022</small>
                      </div>
                    </td>
                    <td><span className="badge bg-primary">DST</span></td>
                    <td>$100,000</td>
                    <td>$108,500</td>
                    <td className="text-success">+8.5%</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default PortfolioBody
