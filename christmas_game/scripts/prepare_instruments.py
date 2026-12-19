"""Re-extract the small editable PCM bank from Debian's TimGM6mb.sf2."""
import hashlib
import json
from pathlib import Path
import struct
import sys
import wave

source = Path(sys.argv[1] if len(sys.argv) > 1 else '/usr/share/sounds/sf2/TimGM6mb.sf2')
sf = source.read_bytes()
out = Path(__file__).resolve().parent.parent / 'web' / 'audio'
out.mkdir(exist_ok=True)
pcm = sf.index(b'smpl') + 8
head = sf.rindex(b'shdr') + 8
# The sample root is the sounding fundamental at the stored sample rate.
bank = {}
for name, index, hz in [
    ('celesta', 386, 1576.3), ('glock', 384, 1856.2),
    ('pizz', 238, 621.8), ('strings', 506, 262.6),
    ('horn', 470, 230.3), ('choir', 497, 365.8), ('sleigh', 61, 1)
]:
    label, start, end, lo, hi, rate = struct.unpack_from('<20s5I', sf, head + 46*index)
    with wave.open(str(out / (name+'.wav')), 'wb') as f:
        f.setparams((1, 2, rate, 0, 'NONE', 'NONE'))
        f.writeframes(sf[pcm+2*start:pcm+2*end])
    bank[name] = dict(label=label.rstrip(b'\0').decode(), sample=index, hz=hz, rate=rate,
                      loopStart=lo-start, loopEnd=hi-start)
(out / 'bank.json').write_text(json.dumps(dict(source=hashlib.sha256(sf).hexdigest(),
    instruments=bank), indent=2)+'\n')
