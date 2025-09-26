"use client"
import DashboardHeaderTwo from "@/layouts/headers/dashboard/DashboardHeaderTwo"
import { useState } from "react"

const FinancialToolsBody = () => {
  const [activeTab, setActiveTab] = useState('asset-allocation')

  return (
    <div className="dashboard-body">
      <div className="position-relative">
        <DashboardHeaderTwo title="Financial Tools" />
        <h2 className="main-title d-block d-lg-none">Financial Tools</h2>
        
        <div className="bg-white card-box border-20">
          <div className="dash-input-wrapper mb-30">
            <h4 className="dash-title-three">Investment Calculation & Analysis Tools</h4>
            <p className="fs-16">Professional-grade financial calculators and analysis tools for investment planning and decision making.</p>
          </div>

          {/* Tool Navigation */}
          <div className="tool-navigation mb-30">
            <ul className="nav nav-tabs border-0">
              <li className="nav-item">
                <button 
                  className={`nav-link ${activeTab === 'asset-allocation' ? 'active' : ''}`}
                  onClick={() => setActiveTab('asset-allocation')}
                >
                  <i className="fa-solid fa-chart-pie me-2"></i>
                  Asset Allocation
                </button>
              </li>
              <li className="nav-item">
                <button 
                  className={`nav-link ${activeTab === 'pro-forma' ? 'active' : ''}`}
                  onClick={() => setActiveTab('pro-forma')}
                >
                  <i className="fa-solid fa-calculator me-2"></i>
                  Pro Forma Calculator
                </button>
              </li>
            </ul>
          </div>

          {/* Asset Allocation Calculator */}
          {activeTab === 'asset-allocation' && (
            <div className="tool-content">
              <div className="row">
                <div className="col-lg-6">
                  <div className="calculator-form">
                    <h5 className="mb-20">Asset Allocation Calculator</h5>
                    <form>
                      <div className="row">
                        <div className="col-md-6 mb-20">
                          <label htmlFor="total-investment">Total Investment Amount</label>
                          <input type="number" id="total-investment" placeholder="1,000,000" className="form-control" />
                        </div>
                        <div className="col-md-6 mb-20">
                          <label htmlFor="risk-tolerance">Risk Tolerance</label>
                          <select id="risk-tolerance" className="form-control">
                            <option value="conservative">Conservative</option>
                            <option value="moderate">Moderate</option>
                            <option value="aggressive">Aggressive</option>
                          </select>
                        </div>
                      </div>
                      <button type="button" className="btn-two mt-20">Calculate Allocation</button>
                    </form>
                  </div>
                </div>
                
                <div className="col-lg-6">
                  <div className="calculator-results">
                    <h5 className="mb-20">Recommended Allocation</h5>
                    <div className="allocation-chart mb-20">
                      <div className="chart-placeholder bg-light p-40 text-center border-20">
                        <i className="fa-solid fa-chart-pie fs-40 text-muted mb-15"></i>
                        <p>Interactive pie chart will appear here</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Pro Forma Calculator */}
          {activeTab === 'pro-forma' && (
            <div className="tool-content">
              <div className="row">
                <div className="col-lg-8">
                  <h5 className="mb-20">Pro Forma Calculator</h5>
                  <form>
                    <div className="row">
                      <div className="col-md-6 mb-20">
                        <label htmlFor="property-value">Property Value</label>
                        <input type="number" id="property-value" placeholder="5,000,000" className="form-control" />
                      </div>
                      <div className="col-md-6 mb-20">
                        <label htmlFor="annual-rent">Annual Rent</label>
                        <input type="number" id="annual-rent" placeholder="400,000" className="form-control" />
                      </div>
                    </div>
                    <button type="button" className="btn-two">Generate Pro Forma</button>
                  </form>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default FinancialToolsBody
