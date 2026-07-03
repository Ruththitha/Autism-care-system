-- Add missing games to learning_activities table

INSERT INTO learning_activities (name, description, difficulty_level, category, recommended_for) VALUES
('Social Stories', 'Learn social situations through interactive stories', 'MEDIUM', 'SOCIAL', 'HIGH_RISK'),
('Turn Taking Game', 'Practice taking turns in fun activities', 'EASY', 'SOCIAL', 'HIGH_RISK'),
('Conversation Builder', 'Build conversation skills step by step', 'HARD', 'LANGUAGE', 'HIGH_RISK'),
('Pattern Recognition', 'Identify and complete patterns', 'MEDIUM', 'COGNITIVE', 'HIGH_RISK');
