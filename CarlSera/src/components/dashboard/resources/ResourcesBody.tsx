"use client"
import DashboardHeaderTwo from "@/layouts/headers/dashboard/DashboardHeaderTwo"

const ResourcesBody = () => {
  return (
    <div className="dashboard-body">
      <div className="position-relative">
        <DashboardHeaderTwo title="Resources" />
        <h2 className="main-title d-block d-lg-none">Resources</h2>
        
        <div className="bg-white card-box border-20">
          <div className="dash-input-wrapper mb-30">
            <h4 className="dash-title-three">Educational Materials & Knowledge Base</h4>
            <p className="fs-16">Access comprehensive educational resources, guides, and interactive tools to enhance your investment knowledge.</p>
          </div>

          {/* Resource Categories */}
          <div className="row">
            <div className="col-lg-6 mb-30">
              <div className="resource-card border-20 p-25">
                <div className="resource-icon mb-20">
                  <i className="fa-solid fa-play-circle fs-40 text-primary"></i>
                </div>
                <h5 className="resource-title mb-15">Go Consensus Video Library</h5>
                <p className="resource-description mb-20">
                  Comprehensive video tutorials covering DST investments, 1031 exchanges, and market analysis.
                </p>
                <div className="resource-stats mb-20">
                  <span className="stat-item">
                    <i className="fa-solid fa-video"></i>
                    <span>45+ Videos</span>
                  </span>
                  <span className="stat-item">
                    <i className="fa-solid fa-clock"></i>
                    <span>12+ Hours</span>
                  </span>
                </div>
                <button className="btn-two w-100">Browse Videos</button>
              </div>
            </div>

            <div className="col-lg-6 mb-30">
              <div className="resource-card border-20 p-25">
                <div className="resource-icon mb-20">
                  <i className="fa-solid fa-desktop fs-40 text-success"></i>
                </div>
                <h5 className="resource-title mb-15">Interactive Demo System</h5>
                <p className="resource-description mb-20">
                  Hands-on interactive demos to practice investment calculations and scenario planning.
                </p>
                <div className="resource-stats mb-20">
                  <span className="stat-item">
                    <i className="fa-solid fa-gamepad"></i>
                    <span>8 Demos</span>
                  </span>
                </div>
                <button className="btn-two w-100">Try Demos</button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default ResourcesBody
