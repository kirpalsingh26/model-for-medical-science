import sys
from pathlib import Path
import pytest

AI_DIR = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(AI_DIR))

from app.preprocessing.tabular import StrokeInputSchema, stroke_payload_to_dataframe
from app.explainability.feature_importance import get_stroke_feature_importance

def test_stroke_schema_validation():
    valid_data = {
        "age": 55.0,
        "gender": "Female",
        "avg_glucose_level": 110.5,
        "bmi": 28.4,
        "hypertension": 0,
        "heart_disease": 0,
        "ever_married": "Yes",
        "work_type": "Private",
        "Residence_type": "Urban",
        "smoking_status": "never smoked"
    }
    schema = StrokeInputSchema(**valid_data)
    assert schema.age == 55.0
    
    df = stroke_payload_to_dataframe(schema)
    assert len(df) == 1
    assert df["gender"].iloc[0] == "Female"

def test_stroke_feature_importance():
    feats = get_stroke_feature_importance()
    assert len(feats) > 0
    assert any(f["feature"] == "Age" for f in feats)
