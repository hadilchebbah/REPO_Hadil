from flask import Flask, request, jsonify
import joblib
import numpy as np
import pandas as pd
import os

app = Flask(__name__)

# Charger tous les modèles
MODELS_DIR = os.path.join(os.path.dirname(__file__), 'models')

def load_models():
    models = {}
    model_files = {
        'linear_regression': 'linear_regression.pkl',
        'random_forest':     'random_forest.pkl',
        'xgboost':           'xgboost.pkl',
        'lightgbm':          'lightgbm.pkl',
        'catboost':          'catboost.pkl',
    }
    for name, filename in model_files.items():
        path = os.path.join(MODELS_DIR, filename)
        if os.path.exists(path):
            models[name] = joblib.load(path)
            print(f"✅ Modèle chargé: {name}")
        else:
            print(f"⚠️  Modèle manquant: {name}")
    return models

MODELS = load_models()

def add_features(T1, T2, T3):
    T_mean     = (T1 + T2 + T3) / 3
    T_trend    = T3 - T1
    T_weighted = 0.2*T1 + 0.3*T2 + 0.5*T3
    T_min      = min(T1, T2, T3)
    T_max      = max(T1, T2, T3)
    T_range    = T_max - T_min
    T_std      = np.std([T1, T2, T3])
    T_cv       = T_std / (T_mean + 1e-9)
    T1xT2      = T1 * T2
    T2xT3      = T2 * T3
    T1xT3      = T1 * T3

    def bin_score(s):
        if s < 8:  return 0
        if s < 12: return 1
        if s < 16: return 2
        return 3

    return {
        'T1': T1, 'T2': T2, 'T3': T3,
        'T_mean': T_mean, 'T_trend': T_trend, 'T_weighted': T_weighted,
        'T_min': T_min, 'T_max': T_max, 'T_range': T_range, 'T_cv': T_cv,
        'T1xT2': T1xT2, 'T2xT3': T2xT3, 'T1xT3': T1xT3,
        'T1_bin': bin_score(T1), 'T2_bin': bin_score(T2), 'T3_bin': bin_score(T3)
    }

def get_mention(score):
    if score < 10: return 'Passable'
    if score < 12: return 'Assez Bien'
    if score < 14: return 'Bien'
    if score < 16: return 'Très Bien'
    return 'Excellent'

def get_statut(score):
    return 'Admis' if score >= 10 else 'Ajourné'

def get_message(mention, language='fr'):
    messages = {
        'fr': {
            'Excellent':  'Félicitations ! Résultat exceptionnel !',
            'Très Bien':  'Très bon résultat ! Continue ainsi !',
            'Bien':       'Bon résultat ! Encore un effort !',
            'Assez Bien': 'Pas mal ! Tu peux faire mieux !',
            'Passable':   'Courage ! Travaille davantage !'
        },
        'en': {
            'Excellent':  'Congratulations! Outstanding result!',
            'Très Bien':  'Very good result! Keep it up!',
            'Bien':       'Good result! Keep improving!',
            'Assez Bien': 'Not bad! You can do even better!',
            'Passable':   'Keep going! Work a little harder!'
        }
    }
    return messages.get(language, messages['fr']).get(mention, '')

@app.route('/predict', methods=['POST'])
def predict():
    try:
        data        = request.get_json()
        T1          = float(data['T1'])
        T2          = float(data['T2'])
        T3          = float(data['T3'])
        model_name  = data.get('model_name', 'random_forest')
        type_examen = data.get('type_examen', 'BEM')
        language    = data.get('language', 'fr')

        if model_name not in MODELS:
            return jsonify({ 'error': f'Modèle {model_name} introuvable.' }), 400

        features = add_features(T1, T2, T3)
        X        = pd.DataFrame([features])
        model    = MODELS[model_name]
        score    = float(model.predict(X)[0])
        score    = round(max(0, min(20, score)), 2)

        mention = get_mention(score)
        statut  = get_statut(score)
        message = get_message(mention, language)

        return jsonify({
            'moyenne_finale_predite': score,
            'mention':     mention,
            'statut':      statut,
            'message':     message,
            'model_used':  model_name,
            'type_examen': type_examen
        })

    except Exception as e:
        return jsonify({ 'error': str(e) }), 500

@app.route('/health', methods=['GET'])
def health():
    return jsonify({
        'status': 'ok',
        'models_available': list(MODELS.keys())
    })

if __name__ == '__main__':
    app.run(host='0.0.0.0', port=5000, debug=True)