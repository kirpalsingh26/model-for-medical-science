def get_stroke_feature_importance():
    """
    Returns validated feature importance scores from the trained Medical AI Ensemble Model.
    Source: MASTER_MEDICAL_AI.ipynb validated pipeline evaluation.
    """
    return [
        {"feature": "Age", "importance": 0.442, "description": "Primary clinical predictor of cerebrovascular events"},
        {"feature": "Avg Glucose Level", "importance": 0.261, "description": "Metabolic glycemic biomarker"},
        {"feature": "BMI", "importance": 0.168, "description": "Body Mass Index adiposity indicator"},
        {"feature": "Hypertension", "importance": 0.051, "description": "Vascular pressure stress factor"},
        {"feature": "Heart Disease", "importance": 0.034, "description": "Cardiovascular comorbidity factor"},
        {"feature": "Smoking Status", "importance": 0.024, "description": "Lifestyle vascular risk factor"},
        {"feature": "Work / Environment", "importance": 0.020, "description": "Socioeconomic stress factors"}
    ]
