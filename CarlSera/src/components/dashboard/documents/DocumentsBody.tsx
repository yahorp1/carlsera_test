"use client"
import DashboardHeaderTwo from "@/layouts/headers/dashboard/DashboardHeaderTwo"
import { useState } from "react"

const DocumentsBody = () => {
  const [activeTab, setActiveTab] = useState('offerings')

  return (
    <div className="dashboard-body">
      <div className="position-relative">
        <DashboardHeaderTwo title="Documents" />
        <h2 className="main-title d-block d-lg-none">Documents</h2>
        
        <div className="bg-white card-box border-20">
          <div className="dash-input-wrapper mb-30">
            <h4 className="dash-title-three">Document Management & Access</h4>
            <p className="fs-16">Access offering documents, compliance materials, and manage your document downloads with integrated DocuSign support.</p>
          </div>

          {/* Document Categories */}
          <div className="document-navigation mb-30">
            <ul className="nav nav-tabs border-0">
              <li className="nav-item">
                <button 
                  className={`nav-link ${activeTab === 'offerings' ? 'active' : ''}`}
                  onClick={() => setActiveTab('offerings')}
                >
                  <i className="fa-solid fa-file-contract me-2"></i>
                  Offering Documents
                </button>
              </li>
              <li className="nav-item">
                <button 
                  className={`nav-link ${activeTab === 'compliance' ? 'active' : ''}`}
                  onClick={() => setActiveTab('compliance')}
                >
                  <i className="fa-solid fa-shield-check me-2"></i>
                  Compliance Materials
                </button>
              </li>
            </ul>
          </div>

          {/* Offering Documents */}
          {activeTab === 'offerings' && (
            <div className="document-content">
              <div className="d-flex justify-content-between align-items-center mb-20">
                <h5>Offering Documents</h5>
                <div className="document-actions">
                  <button className="btn btn-outline-primary btn-sm me-2">
                    <i className="fa-solid fa-search me-1"></i>Search
                  </button>
                  <button className="btn btn-outline-secondary btn-sm">
                    <i className="fa-solid fa-filter me-1"></i>Filter
                  </button>
                </div>
              </div>
              
              <div className="document-grid">
                <div className="row">
                  <div className="col-lg-6 mb-20">
                    <div className="document-card border-20 p-20">
                      <div className="document-header d-flex align-items-start mb-15">
                        <div className="document-icon me-15">
                          <i className="fa-solid fa-file-pdf fs-30 text-danger"></i>
                        </div>
                        <div className="document-info flex-grow-1">
                          <h6 className="document-title mb-5">Premium Retail Portfolio - Private Placement Memorandum</h6>
                          <div className="document-meta">
                            <span className="badge bg-primary me-2">DST</span>
                            <span className="text-muted fs-14">Updated: March 15, 2024</span>
                          </div>
                        </div>
                      </div>
                      <div className="document-description mb-15">
                        <p className="fs-14 text-muted">Comprehensive offering document detailing investment structure, risks, and projected returns.</p>
                      </div>
                      <div className="document-actions d-flex gap-2">
                        <button className="btn btn-primary btn-sm flex-grow-1">
                          <i className="fa-solid fa-eye me-1"></i>View PDF
                        </button>
                        <button className="btn btn-outline-primary btn-sm">
                          <i className="fa-solid fa-download"></i>
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Compliance Materials */}
          {activeTab === 'compliance' && (
            <div className="document-content">
              <h5 className="mb-20">Compliance Materials</h5>
              <div className="compliance-documents">
                <div className="document-list">
                  <div className="document-item d-flex align-items-center p-15 border-bottom">
                    <div className="document-icon me-15">
                      <i className="fa-solid fa-file-shield text-success"></i>
                    </div>
                    <div className="document-info flex-grow-1">
                      <h6 className="document-title mb-5">Form ADV Part 2A - Firm Brochure</h6>
                      <p className="document-meta mb-0 fs-14 text-muted">Investment advisor disclosure document • Updated: January 2024</p>
                    </div>
                    <div className="document-actions">
                      <button className="btn btn-sm btn-outline-primary me-2">View</button>
                      <button className="btn btn-sm btn-outline-secondary">Download</button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default DocumentsBody
