-- Sera Capital AI Investment Portal Database Schema
-- PostgreSQL 14+ compatible
-- Created for Supabase deployment

-- Enable necessary extensions
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";
CREATE EXTENSION IF NOT EXISTS "pg_stat_statements";
CREATE EXTENSION IF NOT EXISTS "pg_trgm";

-- ================================================================
-- CORE USER MANAGEMENT
-- ================================================================

-- Users table (syncs with WordPress)
CREATE TABLE users (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    wp_user_id INTEGER UNIQUE NOT NULL,
    email VARCHAR(255) UNIQUE NOT NULL,
    full_name VARCHAR(255) NOT NULL,
    phone VARCHAR(50),
    
    -- WordPress Integration
    wp_role VARCHAR(50) DEFAULT 'portal_user', -- portal_user, advisor, administrator
    wp_capabilities JSONB DEFAULT '{}',
    
    -- Portal Access Control
    portal_access_granted BOOLEAN DEFAULT FALSE,
    consultation_completed BOOLEAN DEFAULT FALSE,
    consultation_date DATE,
    consultation_notes TEXT,
    
    -- Business Relationships
    advisor_assigned_id UUID REFERENCES users(id) ON DELETE SET NULL,
    hubspot_contact_id VARCHAR(100),
    lead_score INTEGER DEFAULT 0,
    
    -- Metadata
    timezone VARCHAR(100) DEFAULT 'America/New_York',
    preferences JSONB DEFAULT '{}', -- UI preferences, notifications, etc
    tags VARCHAR(255)[], -- Array of tags for categorization
    
    -- Audit Fields
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    last_login_at TIMESTAMP WITH TIME ZONE,
    last_activity_at TIMESTAMP WITH TIME ZONE,
    
    -- Constraints
    CONSTRAINT users_email_valid CHECK (email ~* '^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$'),
    CONSTRAINT users_phone_valid CHECK (phone IS NULL OR phone ~* '^\+?[1-9]\d{1,14}$')
);

-- ================================================================
-- DST PROPERTIES (Airtable Cache)
-- ================================================================

-- DST Properties table (cached from Airtable)
CREATE TABLE dst_properties (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    airtable_id VARCHAR(100) UNIQUE NOT NULL,
    airtable_record_id VARCHAR(100) UNIQUE NOT NULL,
    
    -- Basic Property Info
    name VARCHAR(255) NOT NULL,
    description TEXT,
    property_type VARCHAR(100), -- 'Retail', 'Office', 'Multifamily', 'Industrial', 'Medical', 'Self Storage'
    property_subtype VARCHAR(100), -- 'Shopping Center', 'Single Tenant', etc.
    location VARCHAR(255),
    city VARCHAR(100),
    state VARCHAR(50),
    zip_code VARCHAR(20),
    
    -- Investment Structure
    investment_structure VARCHAR(100) DEFAULT 'DST', -- 'DST', 'TIC', '721 UPREIT'
    sponsor VARCHAR(255),
    sponsor_track_record TEXT,
    
    -- Financial Metrics
    total_offering_size DECIMAL(15,2),
    equity_available DECIMAL(15,2),
    minimum_investment DECIMAL(15,2),
    loan_to_cap_ratio DECIMAL(5,2), -- as percentage
    dst_yield DECIMAL(5,2), -- as percentage
    reit_yield DECIMAL(5,2), -- as percentage
    projected_irr DECIMAL(5,2), -- as percentage
    projected_cash_on_cash DECIMAL(5,2), -- as percentage
    
    -- Property Metrics
    square_footage INTEGER,
    number_of_units INTEGER,
    occupancy_rate DECIMAL(5,2), -- as percentage
    average_lease_term DECIMAL(4,1), -- in years
    wault DECIMAL(4,1), -- Weighted Average Unexpired Lease Term
    
    -- Fee Structure
    fees JSONB DEFAULT '{}', -- {acquisition: 2.0, management: 1.5, disposition: 1.0, etc}
    total_fees DECIMAL(5,2), -- calculated total fees as percentage
    
    -- Additional Metrics
    key_metrics JSONB DEFAULT '{}', -- {cap_rate: 5.5, debt_service_coverage: 1.25, etc}
    tenant_info JSONB DEFAULT '{}', -- {major_tenants: [], credit_ratings: []}
    lease_expirations JSONB DEFAULT '{}', -- breakdown by year
    
    -- Media & Documents
    images JSONB DEFAULT '[]', -- [{url, alt, caption, order, is_primary}]
    documents JSONB DEFAULT '[]', -- [{name, url, type, size, upload_date, category}]
    virtual_tour_url TEXT,
    property_website_url TEXT,
    
    -- Status & Marketing
    status VARCHAR(50) DEFAULT 'active', -- active, sold_out, coming_soon, closed, suspended
    is_featured BOOLEAN DEFAULT FALSE,
    is_new_listing BOOLEAN DEFAULT FALSE,
    marketing_summary TEXT, -- elevator pitch
    investment_highlights TEXT[], -- array of key selling points
    risk_factors TEXT[], -- array of risk considerations
    
    -- SEO & Search
    seo_slug VARCHAR(255) UNIQUE,
    search_keywords TEXT[], -- for internal search
    sort_order INTEGER DEFAULT 0,
    
    -- External Data
    reit_website_url TEXT,
    reit_ticker_symbol VARCHAR(10),
    property_management_company VARCHAR(255),
    
    -- Sync Metadata
    airtable_last_modified TIMESTAMP WITH TIME ZONE,
    synced_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    sync_status VARCHAR(50) DEFAULT 'synced', -- synced, pending, error
    sync_error_message TEXT,
    
    -- Audit Fields
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    
    -- Constraints
    CONSTRAINT dst_properties_status_valid CHECK (status IN ('active', 'sold_out', 'coming_soon', 'closed', 'suspended')),
    CONSTRAINT dst_properties_percentages_valid CHECK (
        (loan_to_cap_ratio IS NULL OR (loan_to_cap_ratio >= 0 AND loan_to_cap_ratio <= 100)) AND
        (dst_yield IS NULL OR (dst_yield >= 0 AND dst_yield <= 50)) AND
        (reit_yield IS NULL OR (reit_yield >= 0 AND reit_yield <= 50)) AND
        (occupancy_rate IS NULL OR (occupancy_rate >= 0 AND occupancy_rate <= 100))
    )
);

-- ================================================================
-- AI CONVERSATIONS & COMPLIANCE
-- ================================================================

-- AI Conversation Sessions
CREATE TABLE ai_conversations (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    session_id VARCHAR(255) NOT NULL,
    
    -- Message Content
    message_type VARCHAR(50) NOT NULL, -- 'user', 'assistant', 'system'
    message_content TEXT NOT NULL,
    message_tokens INTEGER DEFAULT 0,
    
    -- AI Model Info
    ai_model VARCHAR(100) DEFAULT 'claude-3-sonnet', -- claude-3-sonnet, gpt-4, etc
    ai_temperature DECIMAL(3,2) DEFAULT 0.7,
    ai_max_tokens INTEGER,
    ai_response_time_ms INTEGER,
    
    -- Conversation Context
    conversation_turn INTEGER DEFAULT 1, -- position in conversation
    parent_message_id UUID REFERENCES ai_conversations(id) ON DELETE SET NULL,
    properties_referenced UUID[], -- Array of dst_properties.id
    user_context JSONB DEFAULT '{}', -- {consultation_notes, preferences, portfolio}
    ai_context JSONB DEFAULT '{}', -- {system_prompt, retrieved_documents, etc}
    
    -- Investment Advice Compliance
    contains_investment_advice BOOLEAN DEFAULT FALSE,
    risk_warnings_shown BOOLEAN DEFAULT FALSE,
    disclaimers_shown TEXT[], -- array of disclaimers displayed
    compliance_flags JSONB DEFAULT '{}', -- {high_risk_topics: [], regulatory_mentions: []}
    requires_advisor_review BOOLEAN DEFAULT FALSE,
    advisor_reviewed_by UUID REFERENCES users(id) ON DELETE SET NULL,
    advisor_reviewed_at TIMESTAMP WITH TIME ZONE,
    advisor_notes TEXT,
    
    -- User Engagement
    user_rating INTEGER CHECK (user_rating >= 1 AND user_rating <= 5),
    user_feedback TEXT,
    was_helpful BOOLEAN,
    
    -- Technical Metadata
    ip_address INET,
    user_agent TEXT,
    device_type VARCHAR(50), -- desktop, mobile, tablet
    browser VARCHAR(100),
    
    -- Audit Fields
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    
    -- Constraints
    CONSTRAINT ai_conversations_message_type_valid CHECK (message_type IN ('user', 'assistant', 'system')),
    CONSTRAINT ai_conversations_content_not_empty CHECK (LENGTH(TRIM(message_content)) > 0)
);

-- ================================================================
-- USER ACTIVITY TRACKING
-- ================================================================

-- User Activity Tracking (for HubSpot integration and analytics)
CREATE TABLE user_activities (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    session_id VARCHAR(255),
    
    -- Activity Classification
    activity_type VARCHAR(100) NOT NULL, 
    -- page_view, property_view, document_download, calculator_use, 
    -- search_performed, ai_chat_started, portfolio_viewed, profile_updated
    activity_category VARCHAR(50), -- navigation, engagement, conversion, administration
    
    -- Page/Content Information
    page_url TEXT,
    page_title VARCHAR(500),
    referrer_url TEXT,
    property_id UUID REFERENCES dst_properties(id) ON DELETE SET NULL,
    
    -- Engagement Metrics
    time_spent_seconds INTEGER DEFAULT 0,
    scroll_percentage INTEGER DEFAULT 0 CHECK (scroll_percentage >= 0 AND scroll_percentage <= 100),
    clicks_count INTEGER DEFAULT 0,
    interactions_count INTEGER DEFAULT 0,
    
    -- Search & Filter Data
    search_query TEXT,
    filters_applied JSONB DEFAULT '{}', -- {property_type: ['Office'], location: ['NYC'], etc}
    search_results_count INTEGER,
    search_result_clicked INTEGER, -- position of clicked result
    
    -- Document/Content Interaction
    document_name VARCHAR(500),
    document_type VARCHAR(100), -- pdf, video, calculator, etc
    document_category VARCHAR(100), -- offering_memorandum, financial_summary, etc
    download_completed BOOLEAN DEFAULT FALSE,
    
    -- Calculator Usage
    calculator_type VARCHAR(100), -- asset_allocation, cash_flow, etc
    calculator_inputs JSONB DEFAULT '{}',
    calculator_results JSONB DEFAULT '{}',
    
    -- Technical Data
    ip_address INET,
    user_agent TEXT,
    device_type VARCHAR(50), -- desktop, mobile, tablet
    browser VARCHAR(100),
    operating_system VARCHAR(100),
    screen_resolution VARCHAR(20), -- "1920x1080"
    
    -- Geographic Data
    country VARCHAR(100),
    state VARCHAR(100),
    city VARCHAR(100),
    timezone VARCHAR(100),
    
    -- Metadata
    metadata JSONB DEFAULT '{}', -- flexible additional data
    utm_source VARCHAR(255),
    utm_medium VARCHAR(255),
    utm_campaign VARCHAR(255),
    utm_content VARCHAR(255),
    utm_term VARCHAR(255),
    
    -- Audit Fields
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    
    -- Constraints
    CONSTRAINT user_activities_type_not_empty CHECK (LENGTH(TRIM(activity_type)) > 0)
);

-- ================================================================
-- PORTFOLIO MANAGEMENT
-- ================================================================

-- User Investment Portfolio
CREATE TABLE user_portfolios (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    property_id UUID NOT NULL REFERENCES dst_properties(id) ON DELETE CASCADE,
    
    -- Investment Details
    investment_amount DECIMAL(15,2) NOT NULL CHECK (investment_amount > 0),
    investment_date DATE NOT NULL,
    shares_owned DECIMAL(15,4),
    percentage_ownership DECIMAL(8,4), -- percentage of total property
    
    -- Investment Status
    status VARCHAR(50) DEFAULT 'active', -- active, sold, transferred, matured
    acquisition_method VARCHAR(100), -- direct, 1031_exchange, installment
    
    -- Financial Tracking
    total_distributions_received DECIMAL(15,2) DEFAULT 0,
    last_distribution_date DATE,
    last_distribution_amount DECIMAL(15,2),
    projected_annual_income DECIMAL(15,2),
    
    -- Document Tracking
    docusign_envelope_id VARCHAR(255),
    subscription_agreement_signed BOOLEAN DEFAULT FALSE,
    subscription_agreement_date DATE,
    investor_questionnaire_completed BOOLEAN DEFAULT FALSE,
    
    -- Exit Strategy
    planned_exit_date DATE,
    exit_strategy VARCHAR(100), -- hold_to_maturity, sell_to_sponsor, 721_exchange
    exit_completed_date DATE,
    exit_amount DECIMAL(15,2),
    
    -- Notes & Metadata
    investment_notes TEXT,
    advisor_notes TEXT,
    tags VARCHAR(255)[],
    
    -- Audit Fields
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    
    -- Constraints
    UNIQUE(user_id, property_id),
    CONSTRAINT portfolio_status_valid CHECK (status IN ('active', 'sold', 'transferred', 'matured'))
);

-- ================================================================
-- HUBSPOT INTEGRATION
-- ================================================================

-- HubSpot Sync Logs
CREATE TABLE hubspot_sync_log (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID REFERENCES users(id) ON DELETE SET NULL,
    
    -- Sync Operation Details
    sync_type VARCHAR(100) NOT NULL, 
    -- contact_create, contact_update, activity_sync, conversation_sync, 
    -- lead_score_update, property_engagement, portfolio_update
    hubspot_object_type VARCHAR(50), -- contact, deal, activity, note, task
    hubspot_object_id VARCHAR(100),
    
    -- Request/Response Data
    operation VARCHAR(50), -- create, update, delete, get
    request_payload JSONB,
    response_payload JSONB,
    http_status_code INTEGER,
    
    -- Sync Status
    status VARCHAR(50) NOT NULL, -- success, failed, retry, skipped
    error_message TEXT,
    error_code VARCHAR(100),
    retry_count INTEGER DEFAULT 0,
    max_retries INTEGER DEFAULT 3,
    
    -- Batch Information (for bulk operations)
    batch_id UUID,
    batch_size INTEGER,
    batch_position INTEGER,
    
    -- Rate Limiting
    rate_limit_remaining INTEGER,
    rate_limit_reset_timestamp TIMESTAMP WITH TIME ZONE,
    
    -- Processing Metadata
    processing_time_ms INTEGER,
    api_endpoint VARCHAR(500),
    
    -- Audit Fields
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    processed_at TIMESTAMP WITH TIME ZONE,
    next_retry_at TIMESTAMP WITH TIME ZONE,
    
    -- Constraints
    CONSTRAINT hubspot_sync_status_valid CHECK (status IN ('success', 'failed', 'retry', 'skipped'))
);

-- ================================================================
-- AIRTABLE SYNC MANAGEMENT
-- ================================================================

-- Airtable Sync Status Tracking
CREATE TABLE airtable_sync_status (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    
    -- Table Information
    table_name VARCHAR(100) NOT NULL, -- dst_properties, sponsors, etc
    airtable_base_id VARCHAR(100) NOT NULL,
    airtable_table_id VARCHAR(100) NOT NULL,
    
    -- Sync Statistics
    last_sync_started_at TIMESTAMP WITH TIME ZONE,
    last_sync_completed_at TIMESTAMP WITH TIME ZONE,
    sync_duration_seconds INTEGER,
    
    -- Record Counts
    total_airtable_records INTEGER DEFAULT 0,
    records_processed INTEGER DEFAULT 0,
    records_created INTEGER DEFAULT 0,
    records_updated INTEGER DEFAULT 0,
    records_deleted INTEGER DEFAULT 0,
    records_skipped INTEGER DEFAULT 0,
    
    -- Status Tracking
    sync_status VARCHAR(50) DEFAULT 'idle', -- idle, running, completed, failed, cancelled
    current_operation VARCHAR(100), -- fetching_records, processing_batch_1, etc
    progress_percentage INTEGER DEFAULT 0 CHECK (progress_percentage >= 0 AND progress_percentage <= 100),
    
    -- Error Handling
    error_count INTEGER DEFAULT 0,
    last_error_message TEXT,
    error_details JSONB DEFAULT '{}',
    
    -- Performance Metrics
    avg_records_per_second DECIMAL(10,2),
    api_calls_made INTEGER DEFAULT 0,
    rate_limit_delays_seconds INTEGER DEFAULT 0,
    
    -- Incremental Sync Support
    last_successful_sync_at TIMESTAMP WITH TIME ZONE,
    incremental_sync_enabled BOOLEAN DEFAULT TRUE,
    full_sync_required BOOLEAN DEFAULT FALSE,
    
    -- Configuration
    sync_schedule VARCHAR(100), -- hourly, daily, manual, webhook
    auto_sync_enabled BOOLEAN DEFAULT TRUE,
    
    -- Audit Fields
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    
    -- Constraints
    CONSTRAINT airtable_sync_status_valid CHECK (sync_status IN ('idle', 'running', 'completed', 'failed', 'cancelled'))
);

-- ================================================================
-- SYSTEM CONFIGURATION
-- ================================================================

-- System Settings and Configuration
CREATE TABLE system_settings (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    setting_key VARCHAR(100) UNIQUE NOT NULL,
    setting_value JSONB NOT NULL,
    setting_type VARCHAR(50) DEFAULT 'string', -- string, number, boolean, json, array
    
    -- Metadata
    description TEXT,
    category VARCHAR(100), -- ai_config, hubspot_config, ui_config, compliance_config
    is_public BOOLEAN DEFAULT FALSE, -- can be accessed by frontend
    is_sensitive BOOLEAN DEFAULT FALSE, -- contains secrets/passwords
    
    -- Validation
    validation_schema JSONB, -- JSON Schema for value validation
    default_value JSONB,
    
    -- Audit Fields
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    created_by UUID REFERENCES users(id) ON DELETE SET NULL,
    updated_by UUID REFERENCES users(id) ON DELETE SET NULL
);

-- ================================================================
-- COMPLIANCE & AUDIT LOGGING
-- ================================================================

-- Comprehensive Audit Log for Financial Compliance
CREATE TABLE audit_log (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    
    -- User & Session Info
    user_id UUID REFERENCES users(id) ON DELETE SET NULL,
    session_id VARCHAR(255),
    impersonated_by UUID REFERENCES users(id) ON DELETE SET NULL, -- if admin acting as user
    
    -- Action Details
    action VARCHAR(100) NOT NULL, 
    -- login, logout, portal_access_granted, ai_interaction, property_viewed, 
    -- document_downloaded, investment_advice_given, user_created, data_export
    action_category VARCHAR(50), -- authentication, data_access, user_management, investment_activity
    resource_type VARCHAR(100), -- user, dst_property, ai_conversation, portfolio_item
    resource_id VARCHAR(255),
    resource_name VARCHAR(500),
    
    -- Change Tracking
    action_result VARCHAR(50) DEFAULT 'success', -- success, failed, partial
    old_values JSONB,
    new_values JSONB,
    changes_summary TEXT,
    
    -- Compliance Metadata
    compliance_relevant BOOLEAN DEFAULT FALSE,
    regulatory_category VARCHAR(100), -- sec_compliance, privacy, fiduciary_duty, etc
    risk_level VARCHAR(50) DEFAULT 'low', -- low, medium, high, critical
    requires_review BOOLEAN DEFAULT FALSE,
    reviewed_by UUID REFERENCES users(id) ON DELETE SET NULL,
    reviewed_at TIMESTAMP WITH TIME ZONE,
    review_notes TEXT,
    
    -- Technical Context
    ip_address INET,
    user_agent TEXT,
    request_method VARCHAR(10),
    request_url TEXT,
    response_status INTEGER,
    
    -- Geographic & Device Info
    country VARCHAR(100),
    state VARCHAR(100),
    city VARCHAR(100),
    device_type VARCHAR(50),
    browser VARCHAR(100),
    
    -- Additional Metadata
    metadata JSONB DEFAULT '{}',
    duration_ms INTEGER, -- how long the action took
    
    -- Audit Fields
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    
    -- Constraints
    CONSTRAINT audit_log_action_not_empty CHECK (LENGTH(TRIM(action)) > 0),
    CONSTRAINT audit_log_risk_level_valid CHECK (risk_level IN ('low', 'medium', 'high', 'critical'))
);

-- ================================================================
-- PERFORMANCE INDEXES
-- ================================================================

-- Users table indexes
CREATE INDEX idx_users_wp_user_id ON users(wp_user_id);
CREATE INDEX idx_users_email ON users(email);
CREATE INDEX idx_users_portal_access ON users(portal_access_granted) WHERE portal_access_granted = TRUE;
CREATE INDEX idx_users_advisor ON users(advisor_assigned_id) WHERE advisor_assigned_id IS NOT NULL;
CREATE INDEX idx_users_hubspot ON users(hubspot_contact_id) WHERE hubspot_contact_id IS NOT NULL;
CREATE INDEX idx_users_last_activity ON users(last_activity_at DESC) WHERE last_activity_at IS NOT NULL;

-- DST Properties table indexes
CREATE INDEX idx_dst_properties_airtable_id ON dst_properties(airtable_id);
CREATE INDEX idx_dst_properties_status ON dst_properties(status) WHERE status = 'active';
CREATE INDEX idx_dst_properties_type ON dst_properties(property_type);
CREATE INDEX idx_dst_properties_sponsor ON dst_properties(sponsor);
CREATE INDEX idx_dst_properties_location ON dst_properties(city, state);
CREATE INDEX idx_dst_properties_investment_structure ON dst_properties(investment_structure);
CREATE INDEX idx_dst_properties_featured ON dst_properties(is_featured) WHERE is_featured = TRUE;
CREATE INDEX idx_dst_properties_search ON dst_properties USING GIN(search_keywords);
CREATE INDEX idx_dst_properties_yield ON dst_properties(dst_yield DESC) WHERE dst_yield IS NOT NULL;
CREATE INDEX idx_dst_properties_min_investment ON dst_properties(minimum_investment);
CREATE INDEX idx_dst_properties_seo_slug ON dst_properties(seo_slug) WHERE seo_slug IS NOT NULL;
CREATE INDEX idx_dst_properties_sync_status ON dst_properties(sync_status, synced_at);

-- AI Conversations indexes
CREATE INDEX idx_ai_conversations_user ON ai_conversations(user_id);
CREATE INDEX idx_ai_conversations_session ON ai_conversations(session_id);
CREATE INDEX idx_ai_conversations_timestamp ON ai_conversations(created_at DESC);
CREATE INDEX idx_ai_conversations_compliance ON ai_conversations(contains_investment_advice) WHERE contains_investment_advice = TRUE;
CREATE INDEX idx_ai_conversations_review_required ON ai_conversations(requires_advisor_review) WHERE requires_advisor_review = TRUE;
CREATE INDEX idx_ai_conversations_properties ON ai_conversations USING GIN(properties_referenced);
CREATE INDEX idx_ai_conversations_parent ON ai_conversations(parent_message_id) WHERE parent_message_id IS NOT NULL;
CREATE INDEX idx_ai_conversations_turn ON ai_conversations(session_id, conversation_turn);

-- User Activities indexes
CREATE INDEX idx_user_activities_user ON user_activities(user_id);
CREATE INDEX idx_user_activities_timestamp ON user_activities(created_at DESC);
CREATE INDEX idx_user_activities_type ON user_activities(activity_type);
CREATE INDEX idx_user_activities_category ON user_activities(activity_category);
CREATE INDEX idx_user_activities_property ON user_activities(property_id) WHERE property_id IS NOT NULL;
CREATE INDEX idx_user_activities_session ON user_activities(session_id) WHERE session_id IS NOT NULL;
CREATE INDEX idx_user_activities_engagement ON user_activities(user_id, time_spent_seconds DESC) WHERE time_spent_seconds > 0;
CREATE INDEX idx_user_activities_page_views ON user_activities(page_url, created_at DESC) WHERE activity_type = 'page_view';

-- Portfolio indexes
CREATE INDEX idx_user_portfolios_user ON user_portfolios(user_id);
CREATE INDEX idx_user_portfolios_property ON user_portfolios(property_id);
CREATE INDEX idx_user_portfolios_status ON user_portfolios(status) WHERE status = 'active';
CREATE INDEX idx_user_portfolios_investment_date ON user_portfolios(investment_date DESC);
CREATE INDEX idx_user_portfolios_amount ON user_portfolios(investment_amount DESC);

-- HubSpot Sync indexes
CREATE INDEX idx_hubspot_sync_user ON hubspot_sync_log(user_id) WHERE user_id IS NOT NULL;
CREATE INDEX idx_hubspot_sync_timestamp ON hubspot_sync_log(created_at DESC);
CREATE INDEX idx_hubspot_sync_status ON hubspot_sync_log(status);
CREATE INDEX idx_hubspot_sync_type ON hubspot_sync_log(sync_type);
CREATE INDEX idx_hubspot_sync_retry ON hubspot_sync_log(status, next_retry_at) WHERE status = 'retry';
CREATE INDEX idx_hubspot_sync_batch ON hubspot_sync_log(batch_id) WHERE batch_id IS NOT NULL;

-- Airtable Sync indexes
CREATE INDEX idx_airtable_sync_table ON airtable_sync_status(table_name);
CREATE INDEX idx_airtable_sync_status ON airtable_sync_status(sync_status);
CREATE INDEX idx_airtable_sync_schedule ON airtable_sync_status(sync_schedule, last_sync_completed_at);

-- System Settings indexes
CREATE INDEX idx_system_settings_category ON system_settings(category);
CREATE INDEX idx_system_settings_public ON system_settings(is_public) WHERE is_public = TRUE;

-- Audit Log indexes
CREATE INDEX idx_audit_log_user ON audit_log(user_id) WHERE user_id IS NOT NULL;
CREATE INDEX idx_audit_log_timestamp ON audit_log(created_at DESC);
CREATE INDEX idx_audit_log_action ON audit_log(action);
CREATE INDEX idx_audit_log_category ON audit_log(action_category);
CREATE INDEX idx_audit_log_compliance ON audit_log(compliance_relevant) WHERE compliance_relevant = TRUE;
CREATE INDEX idx_audit_log_resource ON audit_log(resource_type, resource_id) WHERE resource_id IS NOT NULL;
CREATE INDEX idx_audit_log_risk_level ON audit_log(risk_level) WHERE risk_level != 'low';
CREATE INDEX idx_audit_log_review_required ON audit_log(requires_review) WHERE requires_review = TRUE;

-- Full-text search indexes
CREATE INDEX idx_dst_properties_fulltext ON dst_properties USING GIN(
    to_tsvector('english', COALESCE(name, '') || ' ' || 
                           COALESCE(description, '') || ' ' ||
                           COALESCE(location, '') || ' ' ||
                           COALESCE(sponsor, ''))
);

-- ================================================================
-- ROW LEVEL SECURITY POLICIES
-- ================================================================

-- Enable RLS on user-sensitive tables
ALTER TABLE users ENABLE ROW LEVEL SECURITY;
ALTER TABLE ai_conversations ENABLE ROW LEVEL SECURITY;
ALTER TABLE user_activities ENABLE ROW LEVEL SECURITY;
ALTER TABLE user_portfolios ENABLE ROW LEVEL SECURITY;
ALTER TABLE audit_log ENABLE ROW LEVEL SECURITY;

-- Users can only see their own data (with exceptions for advisors/admins)
CREATE POLICY "users_own_data" ON users
    FOR ALL USING (
        wp_user_id::text = current_setting('app.user_id', true)
        OR 
        EXISTS (
            SELECT 1 FROM users advisor 
            WHERE advisor.wp_user_id::text = current_setting('app.user_id', true)
            AND advisor.wp_role IN ('advisor', 'administrator')
        )
    );

-- AI conversations privacy
CREATE POLICY "ai_conversations_privacy" ON ai_conversations
    FOR ALL USING (
        user_id IN (
            SELECT id FROM users 
            WHERE wp_user_id::text = current_setting('app.user_id', true)
        )
        OR
        EXISTS (
            SELECT 1 FROM users advisor
            WHERE advisor.wp_user_id::text = current_setting('app.user_id', true)
            AND advisor.wp_role IN ('advisor', 'administrator')
        )
    );

-- User activities privacy
CREATE POLICY "user_activities_privacy" ON user_activities
    FOR ALL USING (
        user_id IN (
            SELECT id FROM users 
            WHERE wp_user_id::text = current_setting('app.user_id', true)
        )
        OR
        EXISTS (
            SELECT 1 FROM users advisor
            WHERE advisor.wp_user_id::text = current_setting('app.user_id', true)
            AND advisor.wp_role IN ('advisor', 'administrator')
        )
    );

-- Portfolio privacy
CREATE POLICY "portfolio_privacy" ON user_portfolios
    FOR ALL USING (
        user_id IN (
            SELECT id FROM users 
            WHERE wp_user_id::text = current_setting('app.user_id', true)
        )
        OR
        EXISTS (
            SELECT 1 FROM users advisor
            WHERE advisor.wp_user_id::text = current_setting('app.user_id', true)
            AND advisor.wp_role IN ('advisor', 'administrator')
        )
    );

-- Audit log visibility (admins and compliance officers only)
CREATE POLICY "audit_log_admin_only" ON audit_log
    FOR SELECT USING (
        EXISTS (
            SELECT 1 FROM users 
            WHERE wp_user_id::text = current_setting('app.user_id', true)
            AND wp_role IN ('administrator')
        )
    );

-- DST Properties are public (no RLS needed)
-- HubSpot sync logs and Airtable sync status are admin-only (handled by application logic)
-- System settings are handled by application logic based on is_public flag

-- ================================================================
-- TRIGGERS FOR UPDATED_AT TIMESTAMPS
-- ================================================================

-- Function to update updated_at timestamp
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = NOW();
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Apply triggers to tables with updated_at columns
CREATE TRIGGER trigger_users_updated_at
    BEFORE UPDATE ON users
    FOR EACH ROW
    EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER trigger_dst_properties_updated_at
    BEFORE UPDATE ON dst_properties
    FOR EACH ROW
    EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER trigger_ai_conversations_updated_at
    BEFORE UPDATE ON ai_conversations
    FOR EACH ROW
    EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER trigger_user_portfolios_updated_at
    BEFORE UPDATE ON user_portfolios
    FOR EACH ROW
    EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER trigger_airtable_sync_status_updated_at
    BEFORE UPDATE ON airtable_sync_status
    FOR EACH ROW
    EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER trigger_system_settings_updated_at
    BEFORE UPDATE ON system_settings
    FOR EACH ROW
    EXECUTE FUNCTION update_updated_at_column();

-- ================================================================
-- INITIAL SYSTEM SETTINGS
-- ================================================================

-- Insert default system settings
INSERT INTO system_settings (setting_key, setting_value, setting_type, description, category, is_public) VALUES
('app_name', '"Sera Capital Investment Portal"', 'string', 'Application display name', 'ui_config', TRUE),
('app_version', '"1.0.0"', 'string', 'Current application version', 'system_config', TRUE),
('maintenance_mode', 'false', 'boolean', 'Enable/disable maintenance mode', 'system_config', FALSE),
('max_file_upload_size', '10485760', 'number', 'Maximum file upload size in bytes (10MB)', 'system_config', TRUE),
('session_timeout_minutes', '480', 'number', 'Session timeout in minutes (8 hours)', 'security_config', FALSE),
('ai_disclaimer_text', '"Investment advice provided by AI is for informational purposes only and should not be considered as professional financial advice. Please consult with a qualified financial advisor before making investment decisions."', 'string', 'AI disclaimer text shown with responses', 'compliance_config', TRUE),
('portal_access_requires_consultation', 'true', 'boolean', 'Require consultation completion for portal access', 'business_config', FALSE),
('hubspot_sync_enabled', 'false', 'boolean', 'Enable HubSpot synchronization', 'integration_config', FALSE),
('airtable_sync_interval_minutes', '30', 'number', 'Airtable sync interval in minutes', 'integration_config', FALSE),
('audit_log_retention_days', '2555', 'number', 'Audit log retention period in days (7 years)', 'compliance_config', FALSE);

-- ================================================================
-- SAMPLE DATA FOR DEVELOPMENT
-- ================================================================

-- Sample user data (for development only)
INSERT INTO users (wp_user_id, email, full_name, wp_role, portal_access_granted, consultation_completed) VALUES
(1, 'admin@seracapital.com', 'Admin User', 'administrator', TRUE, TRUE),
(2, 'advisor@seracapital.com', 'Sera Capital Advisor', 'advisor', TRUE, TRUE),
(3, 'investor@example.com', 'John Investor', 'portal_user', TRUE, TRUE),
(4, 'pending@example.com', 'Pending User', 'portal_user', FALSE, FALSE);

-- Sample DST property (for development only)
INSERT INTO dst_properties (
    airtable_id, airtable_record_id, name, description, property_type, location, 
    city, state, investment_structure, sponsor, total_offering_size, 
    minimum_investment, dst_yield, status, seo_slug
) VALUES (
    'rec123ABC', 'rec123ABC456', 
    'Sample Office Building DST', 
    'Class A office building in downtown financial district',
    'Office', 'Downtown Financial District, New York, NY',
    'New York', 'NY', 'DST', 'Sample Sponsor LLC',
    50000000.00, 25000.00, 6.50, 'active', 'sample-office-building-dst'
);

-- ================================================================
-- COMMENTS AND DOCUMENTATION
-- ================================================================

COMMENT ON DATABASE sera_capital_portal IS 'Sera Capital AI Investment Portal Database - Production Schema v1.0';

COMMENT ON TABLE users IS 'User accounts synchronized with WordPress, includes portal access control';
COMMENT ON TABLE dst_properties IS 'Delaware Statutory Trust properties cached from Airtable for performance';
COMMENT ON TABLE ai_conversations IS 'AI chatbot conversations with compliance tracking for financial services';
COMMENT ON TABLE user_activities IS 'User behavior tracking for analytics and HubSpot integration';
COMMENT ON TABLE user_portfolios IS 'User investment portfolios and position tracking';
COMMENT ON TABLE hubspot_sync_log IS 'HubSpot API synchronization logs and error tracking';
COMMENT ON TABLE airtable_sync_status IS 'Airtable synchronization status and performance metrics';
COMMENT ON TABLE system_settings IS 'Application configuration settings and feature flags';
COMMENT ON TABLE audit_log IS 'Comprehensive audit trail for financial services compliance';

-- Schema creation completed
-- Version: 1.0
-- Created: December 2024
-- Compatible with: PostgreSQL 14+, Supabase
-- Estimated disk usage: ~500MB for 10K users, 1K properties, 100K activities