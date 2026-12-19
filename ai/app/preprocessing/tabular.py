import pandas as pd
from pydantic import BaseModel, Field, field_validator

class StrokeInputSchema(BaseModel):
    age: float = Field(..., ge=0.0, le=120.0, description="Patient age in years")
    gender: str = Field(..., description="Gender: Male, Female, or Other")
    avg_glucose_level: float = Field(..., ge=40.0, le=400.0, description="Average blood glucose level")
    bmi: float = Field(..., ge=10.0, le=100.0, description="Body Mass Index")
    hypertension: int = Field(..., ge=0, le=1, description="Hypertension indicator (0 or 1)")
    heart_disease: int = Field(..., ge=0, le=1, description="Heart disease indicator (0 or 1)")
    ever_married: str = Field(..., description="Ever married: Yes or No")
    work_type: str = Field(..., description="Work type: Private, Self-employed, Govt_job, children, Never_worked")
    Residence_type: str = Field(..., description="Residence type: Urban or Rural")
    smoking_status: str = Field(..., description="Smoking status: formerly smoked, never smoked, smokes, Unknown")

    @field_validator('gender')
    @classmethod
    def validate_gender(cls, v: str) -> str:
        allowed = ['Male', 'Female', 'Other']
        if v not in allowed:
            raise ValueError(f"Gender must be one of {allowed}")
        return v

    @field_validator('ever_married')
    @classmethod
    def validate_married(cls, v: str) -> str:
        allowed = ['Yes', 'No']
        if v not in allowed:
            raise ValueError(f"ever_married must be one of {allowed}")
        return v

    @field_validator('Residence_type')
    @classmethod
    def validate_residence(cls, v: str) -> str:
        allowed = ['Urban', 'Rural']
        if v not in allowed:
            raise ValueError(f"Residence_type must be one of {allowed}")
        return v

def stroke_payload_to_dataframe(payload: StrokeInputSchema) -> pd.DataFrame:
    """
    Converts Pydantic Stroke payload to single-row pandas DataFrame expected by Scikit-learn preprocessor
    """
    return pd.DataFrame([payload.model_dump()])
