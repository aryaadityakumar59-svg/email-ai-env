
from env import EmailEnv
import random

env = EmailEnv()

for i in range(5):
    obs = env.reset()
    print("Email:", obs)

    action = random.choice(["spam", "urgent", "normal"])
    print("Action:", action)

    obs, reward, done, info = env.step(action)
    print("Reward:", reward, "| Correct:", info["correct"])
