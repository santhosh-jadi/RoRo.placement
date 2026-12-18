-- RoRo Placement Platform Initial PostgreSQL Schema

CREATE TABLE IF NOT EXISTS users (
    id UUID PRIMARY KEY,
    email VARCHAR(255) NOT NULL UNIQUE,
    username VARCHAR(80) NOT NULL UNIQUE,
    full_name VARCHAR(150) NOT NULL,
    password_hash VARCHAR(255),
    role VARCHAR(20) NOT NULL DEFAULT 'STUDENT',
    auth_provider VARCHAR(20) NOT NULL DEFAULT 'LOCAL',
    provider_id VARCHAR(255),
    email_verified BOOLEAN NOT NULL DEFAULT FALSE,
    avatar_url VARCHAR(512),
    bio TEXT,
    target_companies VARCHAR(500),
    preferred_language VARCHAR(20) NOT NULL DEFAULT 'cpp',
    theme VARCHAR(20) NOT NULL DEFAULT 'dark',
    daily_goal INTEGER NOT NULL DEFAULT 2,
    email_notifications BOOLEAN NOT NULL DEFAULT TRUE,
    enabled BOOLEAN NOT NULL DEFAULT TRUE,
    current_streak INTEGER NOT NULL DEFAULT 0,
    longest_streak INTEGER NOT NULL DEFAULT 0,
    last_active_date DATE,
    created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS verification_tokens (
    id UUID PRIMARY KEY,
    user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    token VARCHAR(255) NOT NULL UNIQUE,
    token_type VARCHAR(30) NOT NULL,
    expires_at TIMESTAMP WITH TIME ZONE NOT NULL,
    used_at TIMESTAMP WITH TIME ZONE,
    created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS refresh_tokens (
    id UUID PRIMARY KEY,
    user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    token_hash VARCHAR(255) NOT NULL UNIQUE,
    expires_at TIMESTAMP WITH TIME ZONE NOT NULL,
    revoked BOOLEAN NOT NULL DEFAULT FALSE,
    created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS dsa_sections (
    id VARCHAR(64) PRIMARY KEY,
    name VARCHAR(120) NOT NULL,
    expected_count INTEGER NOT NULL DEFAULT 0,
    icon VARCHAR(50),
    color VARCHAR(30),
    priority VARCHAR(30),
    description TEXT,
    display_order INTEGER NOT NULL DEFAULT 0
);

CREATE TABLE IF NOT EXISTS problems (
    id VARCHAR(64) PRIMARY KEY,
    section_id VARCHAR(64) NOT NULL REFERENCES dsa_sections(id) ON DELETE RESTRICT,
    problem_order INTEGER NOT NULL,
    title VARCHAR(255) NOT NULL,
    difficulty VARCHAR(20) NOT NULL,
    priority VARCHAR(50),
    patterns_json TEXT,
    companies_json TEXT,
    leetcode_url VARCHAR(512),
    video_url VARCHAR(512),
    visualization_type VARCHAR(64),
    description TEXT NOT NULL,
    examples_json TEXT,
    brute_force_json TEXT,
    optimized_json TEXT,
    solutions_json TEXT,
    starter_codes_json TEXT,
    editorial_notes TEXT,
    fn_name VARCHAR(120),
    is_class_simulation BOOLEAN NOT NULL DEFAULT FALSE,
    is_linked_list BOOLEAN NOT NULL DEFAULT FALSE,
    is_linked_list_multi BOOLEAN NOT NULL DEFAULT FALSE,
    is_tree BOOLEAN NOT NULL DEFAULT FALSE,
    return_tree BOOLEAN NOT NULL DEFAULT FALSE,
    return_direct BOOLEAN NOT NULL DEFAULT FALSE,
    is_intersection_list BOOLEAN NOT NULL DEFAULT FALSE,
    created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS test_cases (
    id UUID PRIMARY KEY,
    problem_id VARCHAR(64) NOT NULL REFERENCES problems(id) ON DELETE CASCADE,
    case_order INTEGER NOT NULL DEFAULT 1,
    is_hidden BOOLEAN NOT NULL DEFAULT FALSE,
    input_json TEXT,
    expected_json TEXT,
    operations_json TEXT,
    args_json TEXT,
    extra_meta_json TEXT,
    description VARCHAR(255)
);

CREATE TABLE IF NOT EXISTS user_problem_progress (
    id UUID PRIMARY KEY,
    user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    problem_id VARCHAR(64) NOT NULL REFERENCES problems(id) ON DELETE CASCADE,
    solved BOOLEAN NOT NULL DEFAULT FALSE,
    starred BOOLEAN NOT NULL DEFAULT FALSE,
    notes TEXT,
    drafts_json TEXT,
    solved_at TIMESTAMP WITH TIME ZONE,
    updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT NOW(),
    CONSTRAINT uq_user_problem UNIQUE (user_id, problem_id)
);

CREATE TABLE IF NOT EXISTS submissions (
    id UUID PRIMARY KEY,
    user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    problem_id VARCHAR(64) NOT NULL REFERENCES problems(id) ON DELETE CASCADE,
    language VARCHAR(20) NOT NULL,
    code TEXT NOT NULL,
    status VARCHAR(40) NOT NULL,
    passed_count INTEGER NOT NULL DEFAULT 0,
    total_count INTEGER NOT NULL DEFAULT 0,
    runtime_ms DOUBLE PRECISION NOT NULL DEFAULT 0,
    memory_kb INTEGER NOT NULL DEFAULT 0,
    execution_engine VARCHAR(32) NOT NULL,
    stdout_log TEXT,
    error_message TEXT,
    case_results_json TEXT,
    is_submit BOOLEAN NOT NULL DEFAULT TRUE,
    created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS daily_activity (
    id UUID PRIMARY KEY,
    user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    activity_date DATE NOT NULL,
    problems_solved INTEGER NOT NULL DEFAULT 0,
    submissions_count INTEGER NOT NULL DEFAULT 0,
    CONSTRAINT uq_user_activity_date UNIQUE (user_id, activity_date)
);

CREATE TABLE IF NOT EXISTS mentor_feedback (
    id UUID PRIMARY KEY,
    mentor_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    student_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    problem_id VARCHAR(64) REFERENCES problems(id) ON DELETE SET NULL,
    submission_id UUID REFERENCES submissions(id) ON DELETE SET NULL,
    feedback_type VARCHAR(30) NOT NULL DEFAULT 'GUIDANCE',
    message TEXT NOT NULL,
    is_read BOOLEAN NOT NULL DEFAULT FALSE,
    created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_problems_section ON problems(section_id);
CREATE INDEX IF NOT EXISTS idx_test_cases_problem ON test_cases(problem_id, is_hidden);
CREATE INDEX IF NOT EXISTS idx_progress_user ON user_problem_progress(user_id);
CREATE INDEX IF NOT EXISTS idx_submissions_user_prob ON submissions(user_id, problem_id, created_at DESC);
CREATE INDEX IF NOT EXISTS idx_activity_user_date ON daily_activity(user_id, activity_date DESC);
CREATE INDEX IF NOT EXISTS idx_feedback_student ON mentor_feedback(student_id, created_at DESC);
