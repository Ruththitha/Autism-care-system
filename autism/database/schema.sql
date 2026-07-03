CREATE TABLE users (
    id BIGINT PRIMARY KEY AUTO_INCREMENT,
    username VARCHAR(50) UNIQUE NOT NULL,
    password VARCHAR(255) NOT NULL,
    email VARCHAR(100) UNIQUE NOT NULL,
    role VARCHAR(20) DEFAULT 'USER',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE screening_responses (
    id BIGINT PRIMARY KEY AUTO_INCREMENT,
    user_id BIGINT NOT NULL,
    q1 INT, q2 INT, q3 INT, q4 INT, q5 INT,
    q6 INT, q7 INT, q8 INT, q9 INT, q10 INT,
    q11 INT, q12 INT, q13 INT, q14 INT, q15 INT,
    q16 INT, q17 INT, q18 INT, q19 INT, q20 INT,
    prediction_result VARCHAR(50),
    risk_score DECIMAL(5,2),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id)
);

CREATE TABLE learning_activities (
    id BIGINT PRIMARY KEY AUTO_INCREMENT,
    name VARCHAR(100) NOT NULL,
    description TEXT,
    difficulty_level VARCHAR(20),
    category VARCHAR(50),
    recommended_for VARCHAR(50)
);

CREATE TABLE game_performance (
    id BIGINT PRIMARY KEY AUTO_INCREMENT,
    user_id BIGINT NOT NULL,
    activity_id BIGINT NOT NULL,
    score INT,
    completion_time INT,
    accuracy DECIMAL(5,2),
    played_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id),
    FOREIGN KEY (activity_id) REFERENCES learning_activities(id)
);

INSERT INTO learning_activities (name, description, difficulty_level, category, recommended_for) VALUES
('Social Stories', 'Learn social situations through interactive stories', 'MEDIUM', 'SOCIAL', 'HIGH_RISK'),
('Emotion Recognition', 'Identify facial expressions and emotions', 'MEDIUM', 'SOCIAL', 'HIGH_RISK'),
('Turn Taking Game', 'Practice taking turns in fun activities', 'EASY', 'SOCIAL', 'HIGH_RISK'),
('Conversation Builder', 'Build conversation skills step by step', 'HARD', 'LANGUAGE', 'HIGH_RISK'),
('Color Matching', 'Match colors to improve visual recognition', 'EASY', 'COGNITIVE', 'HIGH_RISK'),
('Shape Sorting', 'Sort shapes to enhance pattern recognition', 'EASY', 'COGNITIVE', 'HIGH_RISK'),
('Memory Cards', 'Flip cards to find matching pairs', 'MEDIUM', 'MEMORY', 'HIGH_RISK'),
('Pattern Recognition', 'Identify and complete patterns', 'MEDIUM', 'COGNITIVE', 'HIGH_RISK'),
('Story Sequencing', 'Arrange story events in correct order', 'HARD', 'LANGUAGE', 'HIGH_RISK');
