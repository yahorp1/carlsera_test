"use client"
import { useState } from "react"
import DashboardHeaderOne from "@/layouts/headers/dashboard/DashboardHeaderOne"
import DashboardHeaderTwo from "@/layouts/headers/dashboard/DashboardHeaderTwo"

const DSTPropertiesBody = () => {
  const [viewMode, setViewMode] = useState('cards')
  const [selectedPropertyTypes, setSelectedPropertyTypes] = useState<string[]>(['Multifamily'])
  const [selectedGeography, setSelectedGeography] = useState<string[]>(['Southeast'])

  const toggleSelection = (item: string, selectedItems: string[], setSelectedItems: (items: string[]) => void) => {
    if (selectedItems.includes(item)) {
      setSelectedItems(selectedItems.filter(i => i !== item))
    } else {
      setSelectedItems([...selectedItems, item])
    }
  }

  // Sample property data matching the design
  const properties = [
    {
      id: 1,
      name: "Veridian Grand",
      location: "Atlanta, GA",
      image: "https://lh3.googleusercontent.com/aida-public/AB6AXuDCQm0kkukl8xL64Kgiq86h-wS_bxIPdWdGc4huRkFohtkB3hViikpy_oYnM3Ebz5zLJwDKTqLuMX52eg0TwCZY-qnRk1kxJYlTnI5IMvaJdbcf1cIT20ECeEUYaK8lA9QjYkUPOZdQwkWKogrYANKnOGGVs2HOTJ9e9Lysm90V6_zg-kIB7buZbCLgiIZqybgEPk4Ig712JYGKSFkgZwCZmbAfF5VaouVrI3fZ3ruldQ_Lah_y4-wRxwdlTIQeNt5rk16tpcrwckU",
      equityAvailable: "$15.4M",
      projectedYield: "5.75%",
      minimumInvestment: "$100,000",
      loanToValue: "48%",
      propertyType: "Multifamily",
      sponsor: "Capital Square",
      squareFootage: "250,000",
      status: "NEW OFFERING",
      statusColor: "success",
      isFavorite: false
    },
    {
      id: 2,
      name: "Crestwood Towers",
      location: "Dallas, TX",
      image: "https://lh3.googleusercontent.com/aida-public/AB6AXuAax4MVZrfjPItgVdJ7xKFSTGgLaUZJ1d-pDnzwaW9Ovd_W4yHnq9RrTuC7QtnCC5BCyC8jutQZ6F9IaaWBKPmq5SHTVhJ4yHZcRL4oPdKGKsfv4sxiTOg-Kf1eV5zAVAdG5nZxz5LyFPxR7-2gwHgpKeoNRN4AA5ghSRKubum3CimAk7Op8t95k4ozyZFXXJX8iPssDtS9XqX0e04gBvE7fcQsmvIDII1F-VTxay8VnDMHogplMJAYcAmqqt2ruiKZ_uV-zZCG5bA",
      equityAvailable: "$5.2M",
      projectedYield: "6.10%",
      minimumInvestment: "$50,000",
      loanToValue: "52%",
      propertyType: "Office",
      sponsor: "Inland Private",
      squareFootage: "320,000",
      status: "CLOSING SOON",
      statusColor: "warning",
      isFavorite: true
    },
    {
      id: 3,
      name: "Riverfront Plaza",
      location: "Chicago, IL",
      image: "https://lh3.googleusercontent.com/aida-public/AB6AXuD6B83RTyR1lFZypac46_N5cqNF9kYh8nyzyGVi8tBbKVw_UEVk8uy-IROJK9pjSWyLmRY0Z4NMrUuRLqSO13WKiI5ejPn-5dcq010uALe7ZnvTwkDwAJXGOKak9xUeZp9c5vT8mJtAP0gWXxokppKzeD50T4pV6lCUIEOz8yKLlSl6XnODNE0P5FSU-Ho8E6nJ0RrEU_35EFRKntRdadHP7qx0vj93VrPHX8zQz5KLBzPP2Oly_kTDwnfrAVfdfQOMZrJMQM559pU",
      equityAvailable: "$22.8M",
      projectedYield: "5.50%",
      minimumInvestment: "$100,000",
      loanToValue: "45%",
      propertyType: "Retail",
      sponsor: "Passco",
      squareFootage: "180,000",
      status: "NEW OFFERING",
      statusColor: "success",
      isFavorite: false
    },
    {
      id: 4,
      name: "Sunscape Villas",
      location: "Phoenix, AZ",
      image: "https://lh3.googleusercontent.com/aida-public/AB6AXuDWJiJ_QX9BmOutB5N52Deunhxj3ZouexlYHGWMHnjR8guC9Uvy9ikQE75pssHU8Vv_dUkXfoCzfDX9QvJIq-BXKw0LhNACBme5tWrlHlnWDWYlcy_SVtOkbddAC24xsnUCV0qdgwOPn1EeFo-UbdLvRPu91-ja0OrFQdby-VwsUizCW3jPLhgD3sBWr9csiopdnR6XJebQWu6c616fODZi355HP7I4mLMZd8Rci9gAW6g4O4rCCdevxufSeoV3fWjgY9yGgr5b1x4",
      equityAvailable: "$8.1M",
      projectedYield: "6.25%",
      minimumInvestment: "$50,000",
      loanToValue: "55%",
      propertyType: "Multifamily",
      sponsor: "Cantor Fitzgerald",
      squareFootage: "300,000",
      status: null,
      statusColor: null,
      isFavorite: false
    },
    {
      id: 5,
      name: "Bayview Lofts",
      location: "Miami, FL",
      image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBx-USMthWxons6KqchPe4pyYRjT7E4VS1NTUmpX19i4P-USc_b7YNWNYlgsQ0YY3jJQhBnDTMUuo47hWZYZDZ9zX2349mmqDoU_SfF6g4Ajm3Gt-LHKM9AaJVu9GL-OnqA0y5U28S853mhMdO69NdXbgCifp9V5YEnBNtBNiflEFOvHMcV8pu5iZ7uQL0CsG0jmOU8foNx_AU7C1X_Zo6caf7XvGvBnVD7f5VYFg3WC3PmIA-NVcBpY3A-fQLSg4ixNQ4ZFwkaZFQ",
      equityAvailable: "$3.5M",
      projectedYield: "5.90%",
      minimumInvestment: "$75,000",
      loanToValue: "50%",
      propertyType: "Multifamily",
      sponsor: "Inland Private",
      squareFootage: "190,000",
      status: "CLOSING SOON",
      statusColor: "warning",
      isFavorite: false
    },
    {
      id: 6,
      name: "Pinnacle Point",
      location: "Denver, CO",
      image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBBlwrM2y9ozJqRgOPOfkoumjOJIBoXLuylPRqVTDFgJ7Y5rt6mz1wzN_OKGcr_uUSJD9j1HmvsLh44PGT0Sg6Xsvg9CdtdbqymxL9kz6Vk8ejKeoVy8bzVmxEe0rAmJ8uX5eEM1LaDmbUz6F7bvNb6dpjkIzB9LsiuBElY6Mj9FqEDHPXRODJke1Pu3SOzStVef3S5Ewd05xEzPy5pp7Y8RSsOe6bQLiePmKSc7MEzQoP1XkdDDZohUK9W9s_vHC8mOxnXZ7baO8k",
      equityAvailable: "$18.2M",
      projectedYield: "5.60%",
      minimumInvestment: "$100,000",
      loanToValue: "47%",
      propertyType: "Industrial",
      sponsor: "Capital Square",
      squareFootage: "450,000",
      status: "NEW OFFERING",
      statusColor: "success",
      isFavorite: true
    }
  ]

  return (
    <>
      <style jsx>{`
        .modern-dst-page {
          font-family: 'Gordita', sans-serif;
          background-color: #F9F3EF;
        }

        .dashboard-header {
          background: #F9F3EF !important;
          border-radius: 0 !important;
          left: 320px !important;
          right: 0 !important;
          border-bottom: 1px solid #E6EEE9 !important;
        }

        .dashboard-header .search-form {
          border-radius: 25px !important;
          overflow: hidden;
        }

        .dashboard-header .search-form input {
          border: 1px solid #E6EEE9 !important;
          background: white !important;
          font-family: 'Gordita', sans-serif !important;
        }

        .dashboard-header .search-form input:focus {
          border-color: #1F5C4D !important;
          box-shadow: 0 0 0 3px rgba(31, 92, 77, 0.1) !important;
        }
        
        .dashboard-header .btn-two {
          background: #1F5C4D !important;
          border-color: #1F5C4D !important;
          font-family: 'Gordita', sans-serif !important;
          font-weight: 500 !important;
          border-radius: 10px !important;
        }

        .dashboard-header .btn-two:hover {
          background: #0F3D33 !important;
          border-color: #0F3D33 !important;
        }

        .dashboard-header .user-avatar {
          border: 3px solid white !important;
        }

        .search-input {
          border: 1px solid #E6EEE9;
          border-radius: 0.75rem;
          padding: 0.875rem 1rem 0.875rem 3.5rem;
          font-size: 1.125rem;
          width: 100%;
          background-color: white;
          font-family: 'Gordita', sans-serif;
          color: #0E231C;
          transition: all 0.3s ease;
        }

        .search-input:focus {
          border-color: #1F5C4D;
          box-shadow: 0 0 0 3px rgba(31, 92, 77, 0.1);
          outline: none;
        }

        .search-input::placeholder {
          color: #6b7280;
          font-size: 1rem;
        }

        .search-icon {
          position: absolute;
          left: 1.25rem;
          top: 50%;
          transform: translateY(-50%);
          color: #6b7280;
          font-size: 1.125rem;
          z-index: 2;
        }

        .filter-container {
          background: white;
          border: 1px solid #E6EEE9;
          border-radius: 0.75rem;
          padding: 1.5rem;
        }

        .filter-group {
          margin-bottom: 1rem;
        }

        .filter-label {
          font-size: 0.75rem;
          font-weight: 500;
          color: #6b7280;
          margin-bottom: 0.25rem;
          display: block;
          font-family: 'Gordita', sans-serif;
        }

        .filter-multiselect {
          border: 1px solid #E6EEE9;
          border-radius: 0.5rem;
          background-color: white;
          min-height: 120px;
          padding: 0.5rem;
          font-family: 'Gordita', sans-serif;
          font-size: 0.875rem;
        }

        .filter-multiselect:focus-within {
          border-color: #1F5C4D;
          box-shadow: 0 0 0 3px rgba(31, 92, 77, 0.1);
          outline: none;
        }

        .filter-option {
          padding: 0.25rem 0.5rem;
          cursor: pointer;
          border-radius: 0.25rem;
          transition: background-color 0.2s ease;
          font-size: 0.875rem;
          color: #374151;
        }

        .filter-option:hover {
          background-color: #f3f4f6;
        }

        .filter-option.selected {
          background-color: rgba(31, 92, 77, 0.1);
          color: #1F5C4D;
          font-weight: 500;
        }

        .range-label {
          font-size: 0.75rem;
          font-weight: 600;
          color: #374151;
          font-family: 'Gordita', sans-serif;
        }

        .range-value {
          font-size: 0.75rem;
          font-weight: 500;
          color: #6b7280;
          font-family: 'Gordita', sans-serif;
        }

        .range-slider {
          -webkit-appearance: none;
          width: 100%;
          height: 4px;
          background: #e5e7eb;
          outline: none;
          opacity: 0.7;
          -webkit-transition: .2s;
          transition: opacity .2s;
          border-radius: 9999px;
        }

        .range-slider::-webkit-slider-thumb {
          -webkit-appearance: none;
          appearance: none;
          width: 16px;
          height: 16px;
          background: #1F5C4D;
          cursor: pointer;
          border-radius: 9999px;
          border: 2px solid white;
        }

        .range-slider::-moz-range-thumb {
          width: 16px;
          height: 16px;
          background: #1F5C4D;
          cursor: pointer;
          border-radius: 9999px;
          border: 2px solid white;
        }

        .range-container {
          position: relative;
        }

        .range-track {
          position: absolute;
          height: 4px;
          background: #1F5C4D;
          top: 50%;
          transform: translateY(-50%);
          z-index: -1;
          pointer-events: none;
        }

        .property-card {
          background: white;
          border: 1px solid #E6EEE9;
          border-radius: 0.75rem;
          overflow: hidden;
          transition: all 0.3s ease;
          height: 100%;
          display: flex;
          flex-direction: column;
        }

        .property-card:hover {
          box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.25);
        }

        .property-card:hover .property-title {
          color: #1F5C4D;
        }

        .property-image {
          height: 14rem;
          width: 100%;
          object-fit: cover;
        }

        .property-status {
          position: absolute;
          top: 1rem;
          left: 1rem;
          padding: 0.25rem 0.75rem;
          border-radius: 9999px;
          font-size: 0.75rem;
          font-weight: 600;
          color: white;
          backdrop-filter: blur(4px);
        }

        .status-success {
          background-color: rgba(34, 197, 94, 0.9);
        }

        .status-warning {
          background-color: rgba(245, 158, 11, 0.9);
        }

        .favorite-btn {
          position: absolute;
          top: 1rem;
          right: 1rem;
          background: rgba(255, 255, 255, 0.2);
          border: none;
          border-radius: 9999px;
          padding: 0.5rem;
          color: white;
          backdrop-filter: blur(4px);
          transition: all 0.3s ease;
          cursor: pointer;
        }

        .favorite-btn:hover {
          background: rgba(255, 255, 255, 0.4);
        }

        .favorite-btn.active {
          color: #ef4444;
        }

        .property-title {
          font-size: 1.25rem;
          font-weight: 500;
          color: #0E231C;
          transition: color 0.3s ease;
        }

        .property-location {
          font-size: 0.875rem;
          color: rgba(14,35,28,0.8);
          opacity: 0.7;
        }

        .property-metrics {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 1rem 0.5rem;
          padding-top: 1rem;
          border-top: 1px solid #E6EEE9;
        }

        .metric-label {
          font-size: 0.75rem;
          color: #6b7280;
        }

        .metric-value {
          font-weight: 500;
          color: #0E231C;
        }

        .property-details {
          padding-top: 1rem;
          border-top: 1px solid #E6EEE9;
          font-size: 0.875rem;
        }

        .detail-row {
          display: flex;
          justify-content: space-between;
          margin-bottom: 0.5rem;
        }

        .detail-label {
          color: #6b7280;
        }

        .detail-value {
          font-weight: 500;
          color: #0E231C;
        }

        .property-actions {
          margin-top: auto;
          padding-top: 1.5rem;
          display: flex;
          gap: 1rem;
        }

        .btn-outline {
          flex: 1;
          border: 1px solid #1F5C4D;
          background: transparent;
          color: #1F5C4D;
          padding: 0.5rem 1rem;
          border-radius: 10px;
          font-size: 0.875rem;
          font-weight: 500;
          transition: all 0.3s ease;
          cursor: pointer;
          font-family: 'Gordita', sans-serif;
        }

        .btn-outline:hover {
          background: #0F3D33;
          border-color: #0F3D33;
          color: white;
        }

        .property-card .btn-primary {
          flex: 1;
          background: #1F5C4D !important;
          color: white !important;
          border: 1px solid #1F5C4D !important;
          padding: 0.5rem 1rem;
          border-radius: 10px;
          font-size: 0.875rem;
          font-weight: 500;
          transition: all 0.3s ease;
          cursor: pointer;
          font-family: 'Gordita', sans-serif;
        }

        .property-card .btn-primary:hover {
          background: #0F3D33 !important;
          border-color: #0F3D33 !important;
        }

        .view-toggle {
          background: white;
          border: 1px solid #E6EEE9;
          border-radius: 0.5rem;
          padding: 0.25rem;
          display: flex;
          align-items: center;
          gap: 0.5rem;
        }

        .view-btn {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          padding: 0.375rem 0.75rem;
          border: none;
          background: transparent;
          color: #6b7280;
          font-size: 0.875rem;
          font-weight: 500;
          border-radius: 0.375rem;
          transition: all 0.3s ease;
          cursor: pointer;
          font-family: 'Gordita', sans-serif;
        }

        .view-btn.active {
          background: #1F5C4D;
          color: white;
        }

        .view-btn:hover:not(.active) {
          color: #1F5C4D;
        }

        .filter-tag {
          display: inline-flex;
          align-items: center;
          gap: 0.25rem;
          background: rgba(31, 92, 77, 0.1);
          color: #1F5C4D;
          padding: 0.25rem 0.75rem;
          border-radius: 9999px;
          font-size: 0.875rem;
          font-weight: 500;
          font-family: 'Gordita', sans-serif;
        }

        .filter-tag button {
          background: none;
          border: none;
          color: rgba(31, 92, 77, 0.7);
          cursor: pointer;
          padding: 0;
          margin-left: 0.25rem;
        }

        .filter-tag button:hover {
          color: #1F5C4D;
        }

        .quick-filter-btn {
          padding: 0.25rem 0.5rem;
          font-size: 0.75rem;
          border-radius: 0.375rem;
          background: rgba(31, 92, 77, 0.1);
          color: #1F5C4D;
          border: none;
          cursor: pointer;
          transition: all 0.3s ease;
          font-family: 'Gordita', sans-serif;
          font-weight: 500;
        }

        .quick-filter-btn:hover {
          background: rgba(31, 92, 77, 0.2);
        }

        .btn-primary:hover {
          background-color: #0F3D33 !important;
          border-color: #0F3D33 !important;
        }

        .material-symbols-outlined {
          font-variation-settings: 'FILL' 0, 'wght' 400, 'GRAD' 0, 'opsz' 24;
        }
      `}</style>
      
      <DashboardHeaderOne />
      <div className="dashboard-body modern-dst-page">
        <div className="position-relative">
          <DashboardHeaderTwo title="DST Properties" />
          <h2 className="main-title d-block d-lg-none">DST Properties</h2>
        
        <div className="bg-white card-box border-20">
            {/* Search Bar */}
            <div className="position-relative w-100 mb-4">
              <i className="fa-solid fa-magnifying-glass search-icon"></i>
              <input 
                className="search-input" 
                placeholder="Search by property name, sponsor, or location..." 
                type="text" 
              />
            </div>

            {/* Advanced Filters */}
            <div className="filter-container mb-4">
              <div className="row g-4 mb-4">
                <div className="col-md-3">
                  <div className="filter-group">
                    <label className="filter-label">Property Type</label>
                    <div className="filter-multiselect">
                      {['Multifamily (52)', 'Office (21)', 'Retail (18)', 'Industrial (15)', 'Healthcare (12)', 'Hospitality (10)'].map((option) => (
                        <div 
                          key={option}
                          className={`filter-option ${selectedPropertyTypes.includes(option.split(' ')[0]) ? 'selected' : ''}`}
                          onClick={() => toggleSelection(option.split(' ')[0], selectedPropertyTypes, setSelectedPropertyTypes)}
                        >
                          {option}
                        </div>
                      ))}
            </div>
          </div>
                </div>
                <div className="col-md-3">
                  <div className="filter-group">
                    <label className="filter-label">Geography/Location</label>
                    <div className="filter-multiselect">
                      {['Northeast (30)', 'Southeast (45)', 'Midwest (20)', 'Southwest (18)', 'West (15)'].map((option) => (
                        <div 
                          key={option}
                          className={`filter-option ${selectedGeography.includes(option.split(' ')[0]) ? 'selected' : ''}`}
                          onClick={() => toggleSelection(option.split(' ')[0], selectedGeography, setSelectedGeography)}
                        >
                          {option}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
                <div className="col-md-3">
                  <div className="filter-group">
                    <label className="filter-label">Investment Size</label>
                    <div className="d-flex justify-content-between mb-2">
                      <span className="range-label">$50K</span>
                      <span className="range-label">$10M</span>
                    </div>
                    <div className="position-relative pt-2">
                      <div className="position-relative h-4 d-flex align-items-center">
                        <input className="range-slider position-absolute w-100 m-0" style={{appearance: 'none'}} max="100" min="0" type="range" defaultValue="0"/>
                        <input className="range-slider position-absolute w-100 m-0" style={{appearance: 'none'}} max="100" min="0" type="range" defaultValue="100"/>
                      </div>
                    </div>
                    <div className="d-flex justify-content-between align-items-center mt-2 gap-2">
                      <div className="d-flex gap-1">
                        <button className="quick-filter-btn">$100K+</button>
                        <button className="quick-filter-btn">$500K+</button>
                        <button className="quick-filter-btn">$1M+</button>
                      </div>
                      <div className="range-value">
                        <span>$2.50M - $7.50M</span>
                </div>
              </div>
            </div>
                </div>
                <div className="col-md-3">
                  <div className="filter-group">
                    <label className="filter-label">Sponsor</label>
                    <div className="filter-multiselect">
                      <div className="filter-option">Inland Private (12)</div>
                      <div className="filter-option">Capital Square (10)</div>
                      <div className="filter-option">Cantor Fitzgerald (8)</div>
                      <div className="filter-option">Passco (7)</div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Additional Range Filters */}
              <div className="row g-4">
                {['PPM Cash Flow', 'REIT Cash', 'DST Cost', 'LTV', 'Commission Credit', 'Min Distributions'].map((label) => (
                  <div key={label} className="col-md-2">
                    <div className="filter-group">
                      <label className="filter-label">{label}</label>
                      <div className="position-relative pt-2">
                        <div className="position-relative h-4 d-flex align-items-center">
                          <input className="range-slider position-absolute w-100 m-0" style={{appearance: 'none'}} max="100" min="0" type="range" defaultValue="25"/>
                          <input className="range-slider position-absolute w-100 m-0" style={{appearance: 'none'}} max="100" min="0" type="range" defaultValue="75"/>
            </div>
                </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Results and Controls */}
            <div className="d-flex flex-wrap align-items-center gap-3 mb-4" style={{fontSize: '0.875rem'}}>
              <p className="fw-medium text-muted mb-0">128 Results</p>
              <div className="d-flex align-items-center gap-2">
                <span className="fw-medium text-muted">Sort by:</span>
                <select className="filter-select" style={{width: 'auto'}}>
                  <option>Newest</option>
                  <option>PPM Cash Flow: High to Low</option>
                  <option>LTV: Low to High</option>
                </select>
                </div>
              <div className="d-flex flex-wrap gap-2">
                <span className="filter-tag">
                  Multifamily
                  <button>✕</button>
                </span>
                <span className="filter-tag">
                  Southeast
                  <button>✕</button>
                </span>
                    </div>
              <div className="ms-auto d-flex align-items-center gap-3">
                <button className="btn btn-link text-muted p-0 fw-medium" style={{fontSize: '0.875rem'}}>Clear All</button>
                <button className="btn btn-primary" style={{padding: '0.5rem 1rem', fontSize: '0.875rem', borderRadius: '10px', fontFamily: 'Gordita, sans-serif', fontWeight: 500, backgroundColor: '#1F5C4D', borderColor: '#1F5C4D'}}>Save View</button>
                  </div>
                </div>

            {/* View Toggle */}
            <div className="d-flex justify-content-between align-items-center mb-4">
              <h2 className="h3 mb-0" style={{fontWeight: 500, fontFamily: 'Gordita, sans-serif', color: '#0E231C'}}>DST Properties</h2>
              <div className="view-toggle">
                <button 
                  className={`view-btn ${viewMode === 'cards' ? 'active' : ''}`}
                  onClick={() => setViewMode('cards')}
                >
                  <span>⊞</span> Cards
                </button>
                <button 
                  className={`view-btn ${viewMode === 'table' ? 'active' : ''}`}
                  onClick={() => setViewMode('table')}
                >
                  <span>☰</span> Table
                </button>
                <button 
                  className={`view-btn ${viewMode === 'cheat' ? 'active' : ''}`}
                  onClick={() => setViewMode('cheat')}
                >
                  <span>📋</span> Cheat Sheet
                </button>
              </div>
            </div>

            {/* Properties Grid */}
            <div className="row g-4">
              {properties.map((property) => (
                <div key={property.id} className="col-sm-6 col-lg-4">
                  <div className="property-card">
                <div className="position-relative">
                  <img 
                        alt={property.name}
                        className="property-image"
                        src={property.image}
                      />
                      {property.status && (
                        <div className={`property-status status-${property.statusColor}`}>
                          {property.status}
                </div>
                      )}
                      <button className={`favorite-btn ${property.isFavorite ? 'active' : ''}`}>
                        <span style={{fontSize: '1.25rem'}}>
                          {property.isFavorite ? '♥' : '♡'}
                        </span>
                      </button>
                    </div>
                    <div className="p-4 d-flex flex-column flex-grow-1">
                      <h3 className="property-title">{property.name}</h3>
                      <p className="property-location">{property.location}</p>
                      
                      <div className="property-metrics mt-3">
                        <div>
                          <p className="metric-label mb-0">Equity Available</p>
                          <p className="metric-value mb-0">{property.equityAvailable}</p>
                        </div>
                        <div>
                          <p className="metric-label mb-0">Projected Yield</p>
                          <p className="metric-value mb-0">{property.projectedYield}</p>
                        </div>
                        <div>
                          <p className="metric-label mb-0">Minimum Investment</p>
                          <p className="metric-value mb-0">{property.minimumInvestment}</p>
                        </div>
                        <div>
                          <p className="metric-label mb-0">Loan-to-Value</p>
                          <p className="metric-value mb-0">{property.loanToValue}</p>
                  </div>
                </div>

                      <div className="property-details mt-3">
                        <div className="detail-row">
                          <span className="detail-label">Property Type</span>
                          <span className="detail-value">{property.propertyType}</span>
                        </div>
                        <div className="detail-row">
                          <span className="detail-label">Sponsor</span>
                          <span className="detail-value">{property.sponsor}</span>
                        </div>
                        <div className="detail-row">
                          <span className="detail-label">Square Footage</span>
                          <span className="detail-value">{property.squareFootage}</span>
              </div>
            </div>

                      <div className="property-actions">
                        <button className="btn-outline">View Details</button>
                        <button className="btn-primary">Invest Now</button>
                </div>
                    </div>
                  </div>
                </div>
              ))}
          </div>
        </div>
        </div>
      </div>
    </>
  )
}

export default DSTPropertiesBody