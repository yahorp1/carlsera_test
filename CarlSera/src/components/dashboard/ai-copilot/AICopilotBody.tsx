"use client"
import DashboardHeaderTwo from "@/layouts/headers/dashboard/DashboardHeaderTwo"
import { useState } from "react"

const AICopilotBody = () => {
  const [message, setMessage] = useState('')

  return (
    <div className="dashboard-body">
      <div className="position-relative">
        <DashboardHeaderTwo title="AI Copilot 🤖" />
        <h2 className="main-title d-block d-lg-none">AI Copilot 🤖</h2>
        
        <div className="bg-white card-box border-20">
          <div className="dash-input-wrapper mb-30">
            <h4 className="dash-title-three">Personalized AI Investment Advisor</h4>
            <p className="fs-16">Get intelligent insights, personalized recommendations, and instant answers to your investment questions powered by Claude 4.0.</p>
          </div>

          {/* Chat Interface */}
          <div className="ai-chat-container">
            <div className="row">
              <div className="col-lg-8">
                <div className="chat-interface">
                  <div className="chat-header d-flex justify-content-between align-items-center p-20 border-bottom">
                    <div className="d-flex align-items-center">
                      <div className="ai-avatar me-15">
                        <i className="fa-solid fa-robot fs-20 text-primary"></i>
                      </div>
                      <div>
                        <h6 className="mb-0">AI Investment Copilot</h6>
                        <small className="text-success">Online • Powered by Claude 4.0</small>
                      </div>
                    </div>
                  </div>
                  
                  <div className="chat-messages p-20" style={{height: '400px', overflowY: 'auto'}}>
                    <div className="message-item mb-20 ai-message">
                      <div className="message-bubble p-15 border-20 bg-light" style={{maxWidth: '80%'}}>
                        <div className="message-content">Hello! I&apos;m your AI Investment Copilot. I can help you with investment analysis, market insights, and personalized recommendations. How can I assist you today?</div>
                        <div className="message-time fs-12 mt-5 text-muted">10:30 AM</div>
                      </div>
                    </div>
                  </div>
                  
                  <div className="chat-input p-20 border-top">
                    <div className="input-group">
                      <input 
                        type="text" 
                        className="form-control" 
                        placeholder="Ask me anything about investments, market trends, or get personalized recommendations..."
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                      />
                      <button className="btn btn-primary">
                        <i className="fa-solid fa-paper-plane"></i>
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Gated Access Notice */}
          <div className="mt-30">
            <div className="alert alert-warning">
              <h6><i className="fa-solid fa-lock me-2"></i>Gated Access Feature</h6>
              <p className="mb-15">AI Copilot access is available only after consultation approval. This ensures personalized and accurate investment advice tailored to your specific needs.</p>
              <div className="d-flex gap-2">
                <button className="btn btn-sm btn-warning">Schedule Consultation</button>
                <button className="btn btn-sm btn-outline-warning">Learn More</button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default AICopilotBody
