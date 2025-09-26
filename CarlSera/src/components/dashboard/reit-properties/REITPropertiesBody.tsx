"use client"
import DashboardHeaderTwo from "@/layouts/headers/dashboard/DashboardHeaderTwo"

const REITPropertiesBody = () => {
  return (
    <div className="dashboard-body">
      <div className="position-relative">
        <DashboardHeaderTwo title="REIT Properties" />
        <h2 className="main-title d-block d-lg-none">REIT Properties</h2>
        
        <div className="bg-white card-box border-20">
          <div className="dash-input-wrapper mb-30">
            <h4 className="dash-title-three">REIT Investment Overview</h4>
            <p className="fs-16">Explore Real Estate Investment Trust opportunities with comprehensive analysis and comparison tools.</p>
          </div>

          {/* REIT Cheat Sheet Table */}
          <div className="mb-40">
            <div className="d-flex justify-content-between align-items-center mb-20">
              <h5>REIT Cheat Sheet</h5>
              <button className="btn-two">Refresh Data</button>
            </div>
            
            <div className="table-responsive">
              <table className="table table-striped">
                <thead>
                  <tr>
                    <th>REIT Name</th>
                    <th>Ticker</th>
                    <th>Sector</th>
                    <th>Dividend Yield</th>
                    <th>Price</th>
                    <th>Properties</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>
                      <div>
                        <strong>Realty Income Corp</strong>
                        <br />
                        <small className="text-muted">The Monthly Dividend Company</small>
                      </div>
                    </td>
                    <td><span className="badge bg-primary">O</span></td>
                    <td>Retail</td>
                    <td className="text-success">5.8%</td>
                    <td>$58.42</td>
                    <td>
                      <span className="property-count">11,200+</span>
                      <small className="text-muted d-block">Auto-updated</small>
                    </td>
                  </tr>
                  <tr>
                    <td>
                      <div>
                        <strong>Prologis Inc</strong>
                        <br />
                        <small className="text-muted">Industrial Real Estate</small>
                      </div>
                    </td>
                    <td><span className="badge bg-primary">PLD</span></td>
                    <td>Industrial</td>
                    <td className="text-success">3.2%</td>
                    <td>$115.67</td>
                    <td>
                      <span className="property-count">4,700+</span>
                      <small className="text-muted d-block">Auto-updated</small>
                    </td>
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

export default REITPropertiesBody
