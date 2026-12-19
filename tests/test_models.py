import unittest
import torch
import torch.nn as nn
import torch.nn.functional as F
from sklearn.ensemble import RandomForestClassifier, ExtraTreesClassifier, StackingClassifier
from sklearn.linear_model import LogisticRegression

class SqueezeExcitation(nn.Module):
    def __init__(self, channel, reduction=16):
        super(SqueezeExcitation, self).__init__()
        self.fc = nn.Sequential(
            nn.Linear(channel, channel // reduction, bias=False),
            nn.ReLU(inplace=True),
            nn.Linear(channel // reduction, channel, bias=False),
            nn.Sigmoid()
        )
    def forward(self, x):
        b, c, _, _ = x.size()
        y = x.view(b, c, -1).mean(dim=2)
        y = self.fc(y).view(b, c, 1, 1)
        return x * y.expand_as(x)

class ResBlock(nn.Module):
    def __init__(self, in_c, out_c, stride=1):
        super(ResBlock, self).__init__()
        self.conv1 = nn.Conv2d(in_c, out_c, 3, stride=stride, padding=1, bias=False)
        self.bn1 = nn.BatchNorm2d(out_c)
        self.conv2 = nn.Conv2d(out_c, out_c, 3, stride=1, padding=1, bias=False)
        self.bn2 = nn.BatchNorm2d(out_c)
        self.se = SqueezeExcitation(out_c)
        self.shortcut = nn.Sequential()
        if stride != 1 or in_c != out_c:
            self.shortcut = nn.Sequential(
                nn.Conv2d(in_c, out_c, 1, stride=stride, bias=False),
                nn.BatchNorm2d(out_c)
            )
    def forward(self, x):
        out = F.relu(self.bn1(self.conv1(x)))
        out = self.bn2(self.conv2(out))
        out = self.se(out)
        out += self.shortcut(x)
        return F.relu(out)

class MedResNet(nn.Module):
    def __init__(self, num_classes=2):
        super(MedResNet, self).__init__()
        self.stem = nn.Sequential(
            nn.Conv2d(1, 16, 3, padding=1, bias=False),
            nn.BatchNorm2d(16),
            nn.ReLU()
        )
        self.layer1 = ResBlock(16, 32, stride=1)
        self.layer2 = ResBlock(32, 64, stride=2)
        self.layer3 = ResBlock(64, 128, stride=2)
        self.pool = nn.AdaptiveAvgPool2d((1, 1))
        self.fc = nn.Sequential(
            nn.Dropout(0.4),
            nn.Linear(128, num_classes)
        )
    def forward(self, x):
        x = self.stem(x)
        x = self.layer1(x)
        x = self.layer2(x)
        x = self.layer3(x)
        x = self.pool(x).view(x.size(0), -1)
        return self.fc(x)

class TestModelArchitectures(unittest.TestCase):

    def test_medresnet_se_forward(self):
        model = MedResNet(num_classes=2)
        model.eval()
        dummy_input = torch.randn(4, 1, 32, 32)
        with torch.no_grad():
            output = model(dummy_input)
        
        self.assertEqual(output.shape, (4, 2), "Output logits shape must be [batch_size, num_classes].")
        probs = torch.softmax(output, dim=1)
        self.assertTrue(torch.all(probs >= 0.0) and torch.all(probs <= 1.0), "Probabilities must be in [0, 1].")

    def test_stacking_ensemble_fit_predict(self):
        X = [[1.0, 2.0], [2.0, 3.0], [3.0, 4.0], [4.0, 5.0], [8.0, 9.0], [9.0, 10.0], [10.0, 11.0], [11.0, 12.0]]
        y = [0, 0, 0, 0, 1, 1, 1, 1]
        
        estimators = [('rf', RandomForestClassifier(n_estimators=5)), ('et', ExtraTreesClassifier(n_estimators=5))]
        clf = StackingClassifier(estimators=estimators, final_estimator=LogisticRegression(), cv=2)
        clf.fit(X, y)
        
        preds = clf.predict(X)
        probs = clf.predict_proba(X)
        
        self.assertEqual(len(preds), 8)
        self.assertEqual(probs.shape, (8, 2))

if __name__ == "__main__":
    unittest.main()
