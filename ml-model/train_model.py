import pandas as pd
import numpy as np
from sklearn.ensemble import RandomForestClassifier
from sklearn.model_selection import train_test_split
import joblib

# Generate synthetic autism screening data (20 questions)
np.random.seed(42)
n_samples = 1000

data = {
    **{f'q{i}': np.random.randint(0, 2, n_samples) for i in range(1, 21)},
    'risk_level': np.random.choice(['LOW_RISK', 'MEDIUM_RISK', 'HIGH_RISK'], n_samples)
}

df = pd.DataFrame(data)

# Features and target
X = df.drop('risk_level', axis=1)
y = df['risk_level']

# Train model
X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2, random_state=42)
model = RandomForestClassifier(n_estimators=100, random_state=42)
model.fit(X_train, y_train)

# Save model
joblib.dump(model, 'autism_model.pkl')
print(f"Model trained with accuracy: {model.score(X_test, y_test):.2f}")
