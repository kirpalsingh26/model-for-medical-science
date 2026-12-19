from app.preprocessing.tabular import StrokeInputSchema, stroke_payload_to_dataframe
from app.explainability.feature_importance import get_stroke_feature_importance

def predict_stroke_risk(payload: StrokeInputSchema, model, preprocessor):
    """
    Executes Stroke risk prediction with Scikit-learn tabular pipeline and feature explanations.
    """
    if model is None or preprocessor is None:
        raise RuntimeError("Stroke model artifacts are not loaded.")

    df_in = stroke_payload_to_dataframe(payload)
    X_processed = preprocessor.transform(df_in)

    prob = float(model.predict_proba(X_processed)[0, 1])
    risk_level = "High Risk" if prob >= 0.5 else "Low Risk"
    confidence = prob if prob >= 0.5 else (1.0 - prob)

    feature_contributions = get_stroke_feature_importance()

    return {
        "risk_level": risk_level,
        "probability": round(prob, 4),
        "confidence": round(confidence, 4),
        "feature_contributions": feature_contributions,
        "model_architecture": "Ensemble (Random Forest + Gradient Boosting Calibrated)",
        "input_summary": payload.model_dump()
    }
