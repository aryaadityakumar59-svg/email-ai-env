
import random

tasks = [
    ("Win a free iPhone now!!!", "spam"),
    ("Meeting at 5 PM", "urgent"),
    ("Hope you are doing well", "normal")
]

def grade(action, correct):
    if action == correct:
        return 1.0
    elif action in ["spam", "urgent", "normal"]:
        return 0.5
    else:
        return 0.0

class EmailEnv:
    def __init__(self):
        self.current_email = None
        self.correct_label = None

    def reset(self):
        self.current_email, self.correct_label = random.choice(tasks)
        return self.current_email

    def step(self, action):
        reward = grade(action, self.correct_label)
        return self.current_email, reward, True, {"correct": self.correct_label}
