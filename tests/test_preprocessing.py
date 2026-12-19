import unittest
import numpy as np
import pandas as pd
from sklearn.preprocessing import StandardScaler
from sklearn.impute import SimpleImputer

class TestPreprocessingPipeline(unittest.TestCase):

    def test_image_normalization_range(self):
        fake_img = np.random.randint(0, 256, size=(32, 32), dtype=np.uint8)
        norm_img = fake_img.astype(np.float32) / 255.0
        self.assertGreaterEqual(norm_img.min(), 0.0)
        self.assertLessEqual(norm_img.max(), 1.0)
        self.assertEqual(norm_img.shape, (32, 32))

    def test_tabular_imputation_and_scaling(self):
        df = pd.DataFrame({
            "age": [45.0, 60.0, np.nan, 70.0],
            "bmi": [25.0, np.nan, 30.0, 28.0],
            "avg_glucose_level": [100.0, 150.0, 120.0, 200.0]
        })
        
        imputer = SimpleImputer(strategy="median")
        df_imputed = imputer.fit_transform(df)
        
        self.assertFalse(np.isnan(df_imputed).any(), "No NaNs should remain after imputation.")
        
        scaler = StandardScaler()
        df_scaled = scaler.fit_transform(df_imputed)
        
        self.assertAlmostEqual(df_scaled.mean(axis=0)[0], 0.0, places=5)
        self.assertAlmostEqual(df_scaled.std(axis=0)[0], 1.0, places=5)

    def test_no_data_leakage(self):
        train_data = np.array([[10.0], [20.0], [30.0]])
        test_data = np.array([[100.0]])
        
        scaler = StandardScaler()
        scaler.fit(train_data) # Fit strictly on train!
        
        test_scaled = scaler.transform(test_data)
        expected_z = (100.0 - 20.0) / np.std(train_data)
        self.assertAlmostEqual(test_scaled[0, 0], expected_z, places=4)

if __name__ == "__main__":
    unittest.main()
