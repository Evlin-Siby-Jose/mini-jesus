import wave
import math
import struct

sample_rate = 44100
duration_sec = 1.0
frequency = 880.0  # A5 note

with wave.open("chime.wav", "w") as wav_file:
    wav_file.setnchannels(1)
    wav_file.setsampwidth(2)
    wav_file.setframerate(sample_rate)
    
    for i in range(int(sample_rate * duration_sec)):
        t = float(i) / sample_rate
        # Envelope: quick attack, slow exponential decay
        envelope = math.exp(-3.0 * t) 
        value = int(32767.0 * 0.3 * envelope * math.sin(2.0 * math.pi * frequency * t))
        data = struct.pack("<h", value)
        wav_file.writeframesraw(data)

print("chime.wav generated.")
