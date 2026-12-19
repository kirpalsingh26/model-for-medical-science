import unittest
import os
import glob
import pandas as pd
import numpy as np

class TestMedicalDataIntegrity(unittest.TestCase):
    
    @classmethod
    def setUpClass(cls):
        cls.root = "/Users/kirpalsingh/Desktop/Model For Medical science"
        cls.mri_pos = glob.glob(os.path.join(cls.root, "data/MR/positive_images/*.jpg"))
        cls.mri_neg = glob.glob(os.path.join(cls.root, "data/MR/negative_images/*.jpg"))
        cls.stroke_csv = os.path.join(cls.root, "data/healthcare-dataset-stroke-data.csv")
        cls.heart_csv = os.path.join(cls.root, "data/heart_failure_clinical_records_dataset.csv")

    def test_mri_dataset_exists_and_populated(self):
        self.assertGreater(len(self.mri_pos), 0, "Positive MRI images should exist.")
        self.assertGreater(len(self.mri_neg), 0, "Negative MRI images should exist.")
        self.assertEqual(len(self.mri_pos), 6072, "Positive MRI count match expected.")
        self.assertEqual(len(self.mri_neg), 2638, "Negative MRI count match expected.")

    def test_stroke_dataset_loading(self):
        self.assertTrue(os.path.exists(self.stroke_csv), "Stroke CSV should exist.")
        df = pd.read_csv(self.stroke_csv)
        self.assertEqual(len(df), 5110, "Stroke dataset row count should be 5110.")
        self.assertIn("stroke", df.columns, "Target column 'stroke' must be present.")
        self.assertIn("id", df.columns, "Patient identifier 'id' must be present.")

    def test_patient_id_uniqueness(self):
        df = pd.read_csv(self.stroke_csv)
        self.assertEqual(df["id"].nunique(), len(df), "Patient IDs must be unique (no patient duplicates across records).")

    def test_heart_failure_dataset_loading(self):
        self.assertTrue(os.path.exists(self.heart_csv), "Heart failure CSV should exist.")
        df = pd.read_csv(self.heart_csv)
        self.assertEqual(len(df), 299, "Heart failure row count should be 299.")
        self.assertIn("DEATH_EVENT", df.columns, "Target 'DEATH_EVENT' must be present.")

if __name__ == "__main__":
    unittest.main()
