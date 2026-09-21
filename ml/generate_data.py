import pandas as pd
import numpy as np
import random

def generate_dataset(records=2000):
    data = []
    streams = ["Science", "Commerce", "Humanities", "Arts"]
    
    for _ in range(records):
        # Generate random base scores for 4 domains (0-100)
        stem = random.randint(30, 100)
        commerce = random.randint(30, 100)
        humanities = random.randint(30, 100)
        creative = random.randint(30, 100)
        
        # Logic for Stream Selection (The "Ground Truth")
        # We pick the stream based on the highest domain score with some noise
        scores = {
            "Science": stem + random.randint(-5, 5),
            "Commerce": commerce + random.randint(-5, 5),
            "Humanities": humanities + random.randint(-5, 5),
            "Arts": creative + random.randint(-5, 5)
        }
        
        recommended_stream = max(scores, key=scores.get)
        top_score = scores[recommended_stream]
        
        # Logic for Confidence (0-100)
        # Confidence is high if the top domain is significantly higher than others
        # and low if all domain scores are similar (unclear path)
        avg_others = (sum(scores.values()) - top_score) / 3
        confidence = min(100, max(30, (top_score - avg_others) * 2 + (top_score * 0.5)))
        
        data.append({
            "stem_avg": stem,
            "commerce_avg": commerce,
            "humanities_avg": humanities,
            "creative_avg": creative,
            "confidence": round(confidence, 2),
            "stream": recommended_stream
        })

    df = pd.DataFrame(data)
    df.to_csv("student_domains_dataset.csv", index=False)
    print(f"Successfully generated {records} records in student_domains_dataset.csv")

if __name__ == "__main__":
    generate_dataset(2000)