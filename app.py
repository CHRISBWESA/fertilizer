from flask import Flask, request, jsonify, send_from_directory
from flask_cors import CORS
import joblib
import pandas as pd
import os

DIST = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'frontend', 'dist')
app = Flask(__name__, static_folder=None)
CORS(app)

BASE = os.path.dirname(os.path.abspath(__file__))

group_model = joblib.load(os.path.join(BASE, 'fertilizer_recommendation_model.pkl'))
spec_model  = joblib.load(os.path.join(BASE, 'fertilizer_specific_model.pkl'))
encoders    = joblib.load(os.path.join(BASE, 'label_encoders.pkl'))
scaler      = joblib.load(os.path.join(BASE, 'scaler.pkl'))

le_grp   = encoders['group_encoder']
le_spec  = encoders['fertilizer']
all_cols = encoders['all_feature_cols']

# Typical application rates (kg/acre) per fertilizer
APPLICATION_RATES = {
    'Urea':          125,
    'MOP':            50,
    'DAP':           100,
    'SSP':           175,
    '14-35-14':       85,
    '20-20':         150,
    '28-28':         150,
    '17-17-17':      120,
    'NPK':           200,
    'Compost':      1000,
    'Zinc Sulphate':  20,
}

FERTILIZER_INFO = {
    '20-20':         {'formula': '20-20-20', 'desc': 'Balanced complete fertilizer'},
    'Urea':          {'formula': '46-0-0',   'desc': 'High-nitrogen fertilizer'},
    '28-28':         {'formula': '28-28-0',  'desc': 'Nitrogen & phosphorus fertilizer'},
    'DAP':           {'formula': '18-46-0',  'desc': 'Diammonium phosphate'},
    '17-17-17':      {'formula': '17-17-17', 'desc': 'Equal NPK fertilizer'},
    '14-35-14':      {'formula': '14-35-14', 'desc': 'High-phosphorus compound'},
    'MOP':           {'formula': '0-0-60',   'desc': 'Muriate of potash'},
    'NPK':           {'formula': 'N-P-K',    'desc': 'Complete NPK blend'},
    'Zinc Sulphate': {'formula': 'ZnSO4',    'desc': 'Zinc micronutrient correction'},
    'Compost':       {'formula': 'Organic',  'desc': 'Organic matter improvement'},
    'SSP':           {'formula': '0-16-0',   'desc': 'Single superphosphate'},
}

GROUP_COLORS = {
    'Nitrogen-Based':   '#16a34a',
    'Potassium-Based':  '#2563eb',
    'Phosphorus-Based': '#d97706',
    'Balanced-NPK':     '#7c3aed',
    'Organic-Micro':    '#0d9488',
}

GROUP_ICONS = {
    'Nitrogen-Based':   'N',
    'Potassium-Based':  'K',
    'Phosphorus-Based': 'P',
    'Balanced-NPK':     'NPK',
    'Organic-Micro':    'ORG',
}


def ppm_to_level(nutrient, value):
    if nutrient == 'N':
        if value < 100:  return 'Low'
        if value < 200:  return 'Adequate'
        return 'High'
    if nutrient == 'P':
        if value < 25:   return 'Low'
        if value < 50:   return 'Adequate'
        return 'High'
    if nutrient == 'K':
        if value < 50:   return 'Low'
        if value < 150:  return 'Adequate'
        return 'High'
    return 'Adequate'


@app.route('/', defaults={'path': ''})
@app.route('/<path:path>')
def serve_react(path):
    if path and os.path.exists(os.path.join(DIST, path)):
        return send_from_directory(DIST, path)
    return send_from_directory(DIST, 'index.html')


@app.route('/api/health', methods=['GET'])
def health():
    return jsonify({'status': 'Smart Fertilizer API running', 'version': '2.0'})


@app.route('/predict', methods=['POST'])
def predict():
    try:
        d = request.get_json(force=True)

        n_ppm = float(d.get('nitrogen_ppm', 100))
        p_ppm = float(d.get('phosphorus_ppm', 20))
        k_ppm = float(d.get('potassium_ppm', 100))

        n_level = ppm_to_level('N', n_ppm)
        p_level = ppm_to_level('P', p_ppm)
        k_level = ppm_to_level('K', k_ppm)

        row = {
            'Soil_pH':                 [float(d.get('soil_ph', 6.5))],
            'Soil_Moisture':           [float(d.get('soil_moisture', 40.0))],
            'Temperature':             [float(d.get('temperature', 28.0))],
            'Rainfall(mm)':            [float(d.get('rainfall_mm', 900.0))],
            'Estimated Yield(ton/ha)': [float(d.get('estimated_yield', 4.5))],
            'Nitrogen_Level':          [n_level],
            'Phosphorus_Level':        [p_level],
            'Potassium_Level':         [k_level],
            'Soil_Type':               [d.get('soil_type', 'Clay')],
            'Crop_Growth_Stage':       [d.get('growth_stage', 'Vegetative')],
            'Season':                  [d.get('season', 'Summer')],
        }

        X = scaler.transform(pd.DataFrame(row))

        grp_code  = group_model.predict(X)[0]
        spec_code = spec_model.predict(X)[0]
        grp_name  = le_grp.inverse_transform([grp_code])[0]
        spec_name = le_spec.inverse_transform([spec_code])[0]

        grp_conf  = float(group_model.predict_proba(X)[0][grp_code])
        spec_conf = float(spec_model.predict_proba(X)[0][spec_code])

        info = FERTILIZER_INFO.get(spec_name, {'formula': spec_name, 'desc': ''})
        rate = APPLICATION_RATES.get(spec_name, 100)

        return jsonify({
            'success':             True,
            'fertilizer_group':    grp_name,
            'group_confidence':    round(grp_conf * 100, 1),
            'group_color':         GROUP_COLORS.get(grp_name, '#16a34a'),
            'group_icon':          GROUP_ICONS.get(grp_name, 'NPK'),
            'specific_fertilizer': spec_name,
            'specific_confidence': round(spec_conf * 100, 1),
            'formula':             info['formula'],
            'description':         info['desc'],
            'application_rate':    rate,
            'nitrogen_level':      n_level,
            'phosphorus_level':    p_level,
            'potassium_level':     k_level,
            'nitrogen_ppm':        n_ppm,
            'phosphorus_ppm':      p_ppm,
            'potassium_ppm':       k_ppm,
        })

    except Exception as e:
        return jsonify({'success': False, 'error': str(e)}), 400


if __name__ == '__main__':
    print('Starting Smart Fertilizer API on http://localhost:5000')
    app.run(host='0.0.0.0', port=5000, debug=True)
