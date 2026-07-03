from flask import Flask, request, jsonify
from flask_cors import CORS
import joblib
import numpy as np

app = Flask(__name__)
CORS(app)

model = joblib.load('autism_model.pkl')

@app.route('/predict', methods=['POST'])
def predict():
    data = request.json
    answers = np.array(data['answers']).reshape(1, -1)
    
    prediction = model.predict(answers)[0]
    probabilities = model.predict_proba(answers)[0]
    risk_score = max(probabilities) * 100
    
    return jsonify({
        'prediction': prediction,
        'risk_score': round(risk_score, 2)
    })

if __name__ == '__main__':
    app.run(port=5000, debug=True)
