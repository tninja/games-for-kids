#!/usr/bin/env python3
"""Render 4 original Uncharted Waters II/IV style orchestral BGM loops using
FluidSynth (libfluidsynth.so.3) + TimGM6mb.sf2 + ffmpeg.

Outputs seamlessly looping stereo MP3 tracks in docs/ddia_game/audio/:
  - sea.mp3     : Trade Winds of Lisbon (32 bars, 6/8, G major / E Dorian)
  - harbor.mp3  : Sunlit Seville Quay   (32 bars, 4/4, A minor / C major Andalusian)
  - storm.mp3   : Fury of the Strait    (32 bars, 4/4, D harmonic minor concerto)
  - endless.mp3 : Voyage to the New World (32 bars, 3/4, Eb major symphonic finale)
"""

import ctypes
import math
import os
import subprocess
import tempfile
import wave
import numpy as np

SF2_PATH = "/usr/share/sounds/sf2/TimGM6mb.sf2"
OUT_DIR = os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), "docs", "ddia_game", "audio")
SAMPLE_RATE = 44100

# MIDI note lookup
N = {
    "D2": 38, "Eb2": 39, "E2": 40, "F2": 41, "Fs2": 42, "G2": 43, "Ab2": 44, "A2": 45, "Bb2": 46, "B2": 47,
    "C3": 48, "Cs3": 49, "D3": 50, "Eb3": 51, "E3": 52, "F3": 53, "Fs3": 54, "G3": 55, "Gs3": 56, "Ab3": 56, "A3": 57, "Bb3": 58, "B3": 59,
    "C4": 60, "Cs4": 61, "D4": 62, "Eb4": 63, "E4": 64, "F4": 65, "Fs4": 66, "G4": 67, "Gs4": 68, "Ab4": 68, "A4": 69, "Bb4": 70, "B4": 71,
    "C5": 72, "Cs5": 73, "D5": 74, "Eb5": 75, "E5": 76, "F5": 77, "Fs5": 78, "G5": 79, "Gs5": 80, "Ab5": 80, "A5": 81, "Bb5": 82, "B5": 83,
    "C6": 84, "D6": 86, "Eb6": 87, "E6": 88, "Fs6": 90, "G6": 91,
}

# General MIDI program numbers (TimGM6mb.sf2)
GM = {
    "harpsi": 6,
    "glockenspiel": 9,
    "church_organ": 19,
    "accordion": 21,
    "nylon_guitar": 24,
    "steel_guitar": 25,
    "cello": 42,
    "contrabass": 43,
    "pizzicato": 45,
    "harp": 46,
    "timpani": 47,
    "strings": 48,
    "slow_strings": 49,
    "french_horn": 60,
    "oboe": 68,
    "flute": 73,
    "recorder": 74,
    "pan_flute": 75,
    "koto": 107,
}


class FluidRenderer:
    def __init__(self, sf2_path: str, sr: int = SAMPLE_RATE):
        self.lib = ctypes.CDLL("libfluidsynth.so.3")
        self.lib.new_fluid_settings.restype = ctypes.c_void_p
        self.lib.fluid_settings_setnum.argtypes = [ctypes.c_void_p, ctypes.c_char_p, ctypes.c_double]
        self.lib.fluid_settings_setint.argtypes = [ctypes.c_void_p, ctypes.c_char_p, ctypes.c_int]
        self.lib.new_fluid_synth.argtypes = [ctypes.c_void_p]
        self.lib.new_fluid_synth.restype = ctypes.c_void_p
        self.lib.fluid_synth_sfload.argtypes = [ctypes.c_void_p, ctypes.c_char_p, ctypes.c_int]
        self.lib.fluid_synth_program_select.argtypes = [
            ctypes.c_void_p, ctypes.c_int, ctypes.c_int, ctypes.c_int, ctypes.c_int
        ]
        self.lib.fluid_synth_noteon.argtypes = [ctypes.c_void_p, ctypes.c_int, ctypes.c_int, ctypes.c_int]
        self.lib.fluid_synth_noteoff.argtypes = [ctypes.c_void_p, ctypes.c_int, ctypes.c_int]
        self.lib.fluid_synth_cc.argtypes = [ctypes.c_void_p, ctypes.c_int, ctypes.c_int, ctypes.c_int]
        self.lib.fluid_synth_write_float.argtypes = [
            ctypes.c_void_p, ctypes.c_int,
            ctypes.c_void_p, ctypes.c_int, ctypes.c_int,
            ctypes.c_void_p, ctypes.c_int, ctypes.c_int,
        ]
        self.lib.delete_fluid_synth.argtypes = [ctypes.c_void_p]
        self.lib.delete_fluid_settings.argtypes = [ctypes.c_void_p]

        self.sr = sr
        self.settings = self.lib.new_fluid_settings()
        self.lib.fluid_settings_setnum(self.settings, b"synth.sample-rate", float(sr))
        self.lib.fluid_settings_setnum(self.settings, b"synth.gain", 0.55)
        self.lib.fluid_settings_setint(self.settings, b"synth.reverb.active", 1)
        self.lib.fluid_settings_setnum(self.settings, b"synth.reverb.room-size", 0.68)
        self.lib.fluid_settings_setnum(self.settings, b"synth.reverb.damp", 0.35)
        self.lib.fluid_settings_setnum(self.settings, b"synth.reverb.width", 0.85)
        self.lib.fluid_settings_setnum(self.settings, b"synth.reverb.level", 0.45)
        self.lib.fluid_settings_setint(self.settings, b"synth.chorus.active", 1)
        self.lib.fluid_settings_setnum(self.settings, b"synth.chorus.level", 0.35)

        self.synth = self.lib.new_fluid_synth(self.settings)
        self.sfid = self.lib.fluid_synth_sfload(self.synth, sf2_path.encode("utf-8"), 1)
        if self.sfid < 0:
            raise RuntimeError(f"Failed to load SoundFont: {sf2_path}")

    def setup_channel(self, ch: int, program: int, vol: int = 100, pan: int = 64, reverb: int = 55, chorus: int = 20, bank: int = 0):
        self.lib.fluid_synth_program_select(self.synth, ch, self.sfid, bank, program)
        self.lib.fluid_synth_cc(self.synth, ch, 7, max(0, min(127, vol)))     # Channel volume
        self.lib.fluid_synth_cc(self.synth, ch, 10, max(0, min(127, pan)))    # Pan (0=L, 64=C, 127=R)
        self.lib.fluid_synth_cc(self.synth, ch, 91, max(0, min(127, reverb))) # Reverb send
        self.lib.fluid_synth_cc(self.synth, ch, 93, max(0, min(127, chorus))) # Chorus send

    def render_events(self, events: list, total_sec: float) -> np.ndarray:
        """Render sorted (time_sec, kind, ch, note, vel) events into stereo float32 array (N, 2)."""
        events_sorted = sorted(events, key=lambda e: (e[0], 0 if e[1] == "off" else 1))
        total_samples = int(round(total_sec * self.sr))
        left = np.zeros(total_samples, dtype=np.float32)
        right = np.zeros(total_samples, dtype=np.float32)

        ev_idx = 0
        cur_sample = 0
        block = 256
        while cur_sample < total_samples:
            # Find next event sample
            while ev_idx < len(events_sorted):
                ev_sample = int(round(events_sorted[ev_idx][0] * self.sr))
                if ev_sample <= cur_sample:
                    _, kind, ch, note, vel = events_sorted[ev_idx]
                    if kind == "on":
                        self.lib.fluid_synth_noteon(self.synth, ch, note, max(1, min(127, vel)))
                    elif kind == "off":
                        self.lib.fluid_synth_noteoff(self.synth, ch, note)
                    ev_idx += 1
                else:
                    break

            next_ev_sample = (
                int(round(events_sorted[ev_idx][0] * self.sr))
                if ev_idx < len(events_sorted)
                else total_samples
            )
            chunk = min(block, total_samples - cur_sample, max(1, next_ev_sample - cur_sample))
            l_ptr = left[cur_sample:].ctypes.data_as(ctypes.c_void_p)
            r_ptr = right[cur_sample:].ctypes.data_as(ctypes.c_void_p)
            self.lib.fluid_synth_write_float(self.synth, chunk, l_ptr, 0, 1, r_ptr, 0, 1)
            cur_sample += chunk

        return np.stack([left, right], axis=1)

    def close(self):
        self.lib.delete_fluid_synth(self.synth)
        self.lib.delete_fluid_settings(self.settings)


def add_note(events: list, ch: int, note: int, start: float, dur: float, vel: int, humanize_idx: int = 0):
    jitter = ((humanize_idx * 17) % 7 - 3) * 0.0022
    t0 = max(0.0, start + jitter)
    t1 = max(t0 + 0.03, t0 + dur)
    events.append((t0, "on", ch, note, vel))
    events.append((t1, "off", ch, note, 0))


def meter_vel(base: int, step_in_bar: int, bar_len: int) -> int:
    if bar_len == 6:
        w = [1.08, 0.78, 0.85, 0.98, 0.80, 0.88][step_in_bar]
    else:
        w = [1.08, 0.76, 0.92, 0.82, 1.00, 0.78, 0.90, 0.84][step_in_bar]
    return max(18, min(124, int(round(base * w))))


# ============================================================================
# 1. SEA TRACK: "Trade Winds of Lisbon" (32 bars, 6/8, G Major / E Dorian)
# Brand-new unmistakably Uncharted Waters II Celtic/Atlantic sailing melody
# RIGHT FROM BAR 1 with Flute + Oboe duet, Harpsichord + Nylon Guitar,
# Cello, Strings & jaunty sailing Tambourine/Tom rhythm!
# ============================================================================
def build_sea_events():
    step = 0.242  # Crisp buoyant 6/8 sailing lilt (~124 BPM eighth)
    bars = []

    # Section A (Bars 1-8): Fresh soaring Uncharted Waters II style sailing anthem in G Major!
    # Hook: D5 -> G5 A5 B5 | A5 G5 F#5 D5 | E5 G5 F#5 E5 D5 B4 | A4 B4 C5 B4 A4 G4 ...
    sec_a = [
        # (chord_arp, bass_notes, lead_steps, counter_steps, pad_chord, grace_map)
        (["G3","D4","B3","G4","B3","D4"], [("G2",3),("D3",3)],
         [(0,"G5",2),(2,"A5",1),(3,"B5",2),(5,"A5",1)],
         [(0,"D5",2),(2,"Fs5",1),(3,"G5",2),(5,"Fs5",1)],
         ["G3","B3","D4"], {0:"Fs5"}),
        (["D3","A3","Fs4","D4","A3","Fs4"], [("Fs2",3),("D3",3)],
         [(0,"A5",2),(2,"G5",1),(3,"Fs5",2),(5,"D5",1)],
         [(0,"Fs5",2),(2,"E5",1),(3,"D5",2),(5,"A4",1)],
         ["D4","Fs4","A4"], {}),
        (["E3","B3","G4","E4","B3","G3"], [("E2",3),("B2",3)],
         [(0,"E5",2),(2,"G5",1),(3,"Fs5",1),(4,"E5",1),(5,"B4",1)],
         [(0,"B4",2),(2,"E5",1),(3,"D5",1),(4,"B4",1),(5,"G4",1)],
         ["E3","G3","B3"], {0:"D5"}),
        (["B2","Fs3","D4","Fs4","D4","Fs3"], [("B2",3),("Fs3",3)],
         [(0,"D5",3),(3,"B4",2),(5,"D5",1)],
         [(0,"Fs4",3),(3,"Fs4",2),(5,"B4",1)],
         ["B3","D4","Fs4"], {}),
        (["C3","G3","E4","G4","E4","G3"], [("C3",3),("G2",3)],
         [(0,"E5",2),(2,"G5",1),(3,"A5",2),(5,"G5",1)],
         [(0,"C5",2),(2,"E5",1),(3,"E5",2),(5,"E5",1)],
         ["C4","E4","G4"], {0:"D5"}),
        (["G3","D4","B3","G4","D4","B3"], [("B2",3),("G2",3)],
         [(0,"G5",2),(2,"Fs5",1),(3,"D5",2),(5,"B4",1)],
         [(0,"D5",2),(2,"D5",1),(3,"B4",2),(5,"G4",1)],
         ["G3","B3","D4"], {}),
        (["A2","E3","C4","E4","C4","E3"], [("A2",3),("E3",3)],
         [(0,"C5",2),(2,"D5",1),(3,"E5",2),(5,"C5",1)],
         [(0,"A4",2),(2,"B4",1),(3,"C5",2),(5,"A4",1)],
         ["A3","C4","E4"], {}),
        (["D3","A3","Fs4","C5","A4","Fs4"], [("D3",3),("A2",3)],
         [(0,"D5",3),(3,"A4",2),(5,"D5",1)],
         [(0,"Fs4",3),(3,"Fs4",2),(5,"A4",1)],
         ["D4","Fs4","A4"], {}),
    ]

    # Bars 1-8: Bright sailing theme with Flute + Oboe duet, Harpsi + Guitar, light percussion RIGHT FROM BAR 1!
    for b in sec_a:
        bars.append((b, False, 0.96))
    # Bars 9-16: Full sails! Richer strings + fuller lively tambourine & frame-drum groove
    for b in sec_a:
        bars.append((b, True, 1.08))

    # Section B (Bars 17-24): E Dorian Celtic Atlantic Adventure (signature Em -> A major bright Dorian lift!)
    sec_b = [
        (["E3","B3","G4","E4","B3","G3"], [("E2",3),("B2",3)],
         [(0,"E5",2),(2,"G5",1),(3,"A5",2),(5,"G5",1)],
         [(0,"B4",3),(3,"E5",3)], ["E3","G3","B3"], {0:"D5"}),
        (["A2","E3","Cs4","A4","E4","Cs4"], [("A2",3),("E3",3)],
         [(0,"A5",2),(2,"G5",1),(3,"E5",2),(5,"Cs5",1)],
         [(0,"E5",2),(2,"Cs5",1),(3,"A4",3)], ["A3","Cs4","E4"], {}),
        (["E3","B3","G4","E4","B3","G3"], [("E2",3),("B2",3)],
         [(0,"G5",2),(2,"Fs5",1),(3,"E5",2),(5,"B4",1)],
         [(0,"B4",2),(2,"D5",1),(3,"B4",3)], ["E3","G3","B3"], {0:"A5"}),
        (["D3","A3","Fs4","D4","A3","Fs3"], [("D3",3),("A2",3)],
         [(0,"D5",3),(3,"Fs5",2),(5,"A5",1)],
         [(0,"A4",3),(3,"D5",3)], ["D4","Fs4","A4"], {}),
        (["C3","G3","E4","G4","E4","G3"], [("C3",3),("G2",3)],
         [(0,"G5",2),(2,"E5",1),(3,"C5",2),(5,"E5",1)],
         [(0,"E5",2),(2,"C5",1),(3,"G4",3)], ["C4","E4","G4"], {}),
        (["G3","D4","B3","G4","D4","B3"], [("G2",3),("D3",3)],
         [(0,"D5",2),(2,"G5",1),(3,"B5",2),(5,"G5",1)],
         [(0,"B4",2),(2,"D5",1),(3,"G5",3)], ["G3","B3","D4"], {}),
        (["A2","E3","C4","E4","C4","E3"], [("A2",3),("E3",3)],
         [(0,"E5",2),(2,"D5",1),(3,"C5",2),(5,"A4",1)],
         [(0,"C5",3),(3,"A4",3)], ["A3","C4","E4"], {}),
        (["B2","Fs3","Eb4","A4","Fs4","Eb4"], [("B2",3),("Fs2",3)],
         [(0,"B4",3),(3,"Eb5",2),(5,"Fs5",1)],
         [(0,"Fs4",3),(3,"B4",3)], ["B3","Eb4","Fs4"], {}),
    ]
    for b in sec_b:
        bars.append((b, True, 1.06))

    # Section C (Bars 25-32): Triumphant Discovery Return
    sec_c = [
        (["E3","B3","G4","E4","B3","G3"], [("E2",3),("B2",3)],
         [(0,"G5",2),(2,"A5",1),(3,"B5",2),(5,"G5",1)],
         [(0,"E5",2),(2,"Fs5",1),(3,"G5",2),(5,"E5",1)], ["E3","G3","B3"], {0:"Fs5"}),
        (["C3","G3","E4","G4","E4","G3"], [("C3",3),("G2",3)],
         [(0,"E5",2),(2,"G5",1),(3,"A5",2),(5,"G5",1)],
         [(0,"C5",2),(2,"E5",1),(3,"E5",2),(5,"E5",1)], ["C4","E4","G4"], {}),
        (["D3","A3","Fs4","A4","Fs4","A3"], [("D3",3),("A2",3)],
         [(0,"A5",2),(2,"B5",1),(3,"A5",2),(5,"Fs5",1)],
         [(0,"Fs5",2),(2,"G5",1),(3,"Fs5",2),(5,"D5",1)], ["D4","Fs4","A4"], {}),
        (["G3","D4","B3","G4","D4","B3"], [("G2",3),("D3",3)],
         [(0,"G5",3),(3,"D5",2),(5,"B4",1)],
         [(0,"D5",3),(3,"B4",2),(5,"G4",1)], ["G3","B3","D4"], {}),
        (["C3","G3","E4","G4","E4","G3"], [("C3",3),("G2",3)],
         [(0,"E5",2),(2,"Fs5",1),(3,"G5",2),(5,"E5",1)],
         [(0,"C5",2),(2,"D5",1),(3,"E5",2),(5,"C5",1)], ["C4","E4","G4"], {}),
        (["A2","E3","C4","E4","C4","E3"], [("A2",3),("E3",3)],
         [(0,"C5",2),(2,"D5",1),(3,"E5",2),(5,"C5",1)],
         [(0,"A4",2),(2,"B4",1),(3,"C5",2),(5,"A4",1)], ["A3","C4","E4"], {}),
        (["D3","A3","Fs4","A4","Fs4","A3"], [("D3",3),("A2",3)],
         [(0,"D5",2),(2,"Fs5",1),(3,"A5",2),(5,"G5",1)],
         [(0,"A4",2),(2,"D5",1),(3,"Fs5",2),(5,"E5",1)], ["D4","Fs4","A4"], {}),
        (["D3","Fs3","C4","A3","Fs3","D3"], [("D3",3),("A2",3)],
         [(0,"Fs5",3),(3,"D5",2),(5,"D5",1)],
         [(0,"D5",3),(3,"A4",3)], ["D4","Fs4","C5"], {}),
    ]
    for b in sec_c:
        bars.append((b, True, 1.05))

    channels = [
        (0, GM["flute"], 114, 58, 62, 22),        # Lead Flute
        (1, GM["oboe"], 82, 82, 58, 18),          # Harmony Oboe
        (2, GM["harpsi"], 74, 34, 48, 12),        # Baroque Harpsichord
        (3, GM["nylon_guitar"], 82, 92, 52, 16),  # Warm Acoustic Guitar
        (4, GM["cello"], 90, 72, 46, 12),         # Bowed Cello Bass
        (5, GM["strings"], 66, 64, 72, 30),       # Warm String Ensemble Pad
    ]

    events = []
    loop_sec = len(bars) * 6 * step
    for rep in range(2):
        offset = rep * loop_sec
        for b_idx, (bar, full, dyn) in enumerate(bars):
            arp, bass_list, lead_list, counter_list, pad, graces = bar
            t_bar = offset + b_idx * 6 * step

            # Rolling 6/8 Harpsichord + Guitar accompaniment
            for i, note_name in enumerate(arp):
                t = t_bar + i * step
                add_note(events, 2, N[note_name], t, step * 1.4, meter_vel(int(68 * dyn), i, 6), b_idx * 6 + i)
                if i in (0, 2, 3, 5):
                    add_note(events, 3, N[note_name], t, step * 1.9, meter_vel(int(74 * dyn), i, 6), b_idx * 6 + i + 3)

            # Cello bass on beats 1 and 4
            for idx_b, (bn, bdur) in enumerate(bass_list):
                t = t_bar + idx_b * 3 * step
                add_note(events, 4, N[bn], t, bdur * step * 0.94, int(86 * dyn), b_idx * 2 + idx_b)

            # Warm String Ensemble pad (subtle in bars 1-8, lush in bars 9-32)
            pad_vel = int((56 if full else 36) * dyn)
            for pnote in pad:
                add_note(events, 5, N[pnote], t_bar, 6 * step * 0.98, pad_vel)

            # Lead Flute + Grace notes
            for s_idx, lname, ldur in lead_list:
                t = t_bar + s_idx * step
                if s_idx in graces:
                    add_note(events, 0, N[graces[s_idx]], max(0.0, t - 0.055), 0.055, int(74 * dyn))
                add_note(events, 0, N[lname], t, ldur * step * 0.94, meter_vel(int(102 * dyn), s_idx, 6), b_idx + s_idx)

            # Oboe 3rd/6th harmony (gentle in A, fuller in A'/B/C)
            oboe_scale = 0.95 if full else 0.65
            for s_idx, cname, cdur in counter_list:
                t = t_bar + s_idx * step
                add_note(events, 1, N[cname], t, cdur * step * 0.92, meter_vel(int(78 * dyn * oboe_scale), s_idx, 6), b_idx + s_idx)

            # Jaunty 6/8 sea-shanty percussion (Channel 9: Low Tom 45, Tambourine 54, Triangle 81)
            add_note(events, 9, 45, t_bar, 0.18, int(72 * dyn))
            add_note(events, 9, 45, t_bar + 3 * step, 0.16, int(58 * dyn))
            if full:
                add_note(events, 9, 54, t_bar + 2 * step, 0.12, int(62 * dyn))
                add_note(events, 9, 54, t_bar + 5 * step, 0.12, int(56 * dyn))
                if b_idx % 4 == 0:
                    add_note(events, 9, 81, t_bar, 0.25, int(44 * dyn))

    return channels, events, loop_sec


# ============================================================================
# 2. HARBOR TRACK: "Sunlit Seville Quay" (32 bars, 4/4, A Minor / C Major)
# Iconic Uncharted Waters II Lisbon / Seville / Mediterranean Harbor & Tavern:
# Real Accordion + Spanish Nylon Guitar + Acoustic Mandolin + Flute + Cello!
# ============================================================================
def build_harbor_events():
    step = 0.285  # Relaxed sunlit Mediterranean 4/4 stroll (~105 BPM eighth)
    bars = []

    sec_a = [
        (["A2","E3","A3","C4","E4","C4","A3","E3"], [("A2",4),("E3",4)],
         [(0,"E5",3),(3,"F5",1),(4,"E5",2),(6,"C5",2)],
         [(0,"C5",4),(4,"A4",4)], ["A3","C4","E4"], {0:"D5"}),
        (["G2","D3","G3","B3","D4","B3","G3","D3"], [("G2",4),("D3",4)],
         [(0,"D5",3),(3,"E5",1),(4,"D5",2),(6,"B4",2)],
         [(0,"B4",4),(4,"G4",4)], ["G3","B3","D4"], {}),
        (["F2","C3","F3","A3","C4","A3","F3","C3"], [("F2",4),("C3",4)],
         [(0,"C5",3),(3,"D5",1),(4,"C5",2),(6,"A4",2)],
         [(0,"A4",4),(4,"F4",4)], ["F3","A3","C4"], {0:"B4"}),
        (["E2","B2","E3","Gs3","B3","D4","B3","Gs3"], [("E2",4),("B2",4)],
         [(0,"B4",4),(4,"Gs4",2),(6,"B4",2)],
         [(0,"Gs4",4),(4,"E4",2),(6,"Gs4",2)], ["E3","Gs3","B3"], {}),
        (["A2","E3","A3","C4","E4","C4","A3","E3"], [("A2",4),("E3",4)],
         [(0,"A4",2),(2,"C5",2),(4,"E5",3),(7,"G5",1)],
         [(0,"C5",2),(2,"E5",2),(4,"C5",4)], ["A3","C4","E4"], {}),
        (["G2","D3","G3","B3","D4","B3","G3","D3"], [("G2",4),("D3",4)],
         [(0,"G5",2),(2,"F5",1),(3,"E5",1),(4,"D5",4)],
         [(0,"D5",2),(2,"B4",2),(4,"B4",4)], ["G3","B3","D4"], {}),
        (["F2","C3","F3","A3","C4","A3","F3","C3"], [("F2",4),("C3",4)],
         [(0,"C5",2),(2,"E5",2),(4,"D5",2),(6,"C5",2)],
         [(0,"A4",2),(2,"C5",2),(4,"A4",4)], ["F3","A3","C4"], {}),
        (["E2","B2","E3","Gs3","D4","B3","Gs3","E3"], [("E2",4),("B2",4)],
         [(0,"B4",4),(4,"E5",2),(6,"D5",2)],
         [(0,"Gs4",4),(4,"B4",4)], ["E3","Gs3","D4"], {}),
    ]

    sec_b = [
        (["C3","G3","C4","E4","G4","E4","C4","G3"], [("C3",4),("G2",4)],
         [(0,"E5",2),(2,"G5",2),(4,"G5",2),(6,"E5",2)],
         [(0,"C5",4),(4,"C5",4)], ["C4","E4","G4"], {0:"D5"}),
        (["B2","G3","B3","D4","G4","D4","B3","G3"], [("B2",4),("G2",4)],
         [(0,"D5",3),(3,"E5",1),(4,"D5",2),(6,"B4",2)],
         [(0,"B4",4),(4,"G4",4)], ["G3","B3","D4"], {}),
        (["A2","E3","A3","C4","E4","C4","A3","E3"], [("A2",4),("E3",4)],
         [(0,"C5",2),(2,"E5",2),(4,"A5",2),(6,"G5",2)],
         [(0,"A4",4),(4,"E5",4)], ["A3","C4","E4"], {}),
        (["E2","B2","E3","G3","B3","G3","E3","B2"], [("E2",4),("B2",4)],
         [(0,"G5",2),(2,"E5",2),(4,"B4",4)],
         [(0,"E5",2),(2,"B4",2),(4,"G4",4)], ["E3","G3","B3"], {}),
        (["F2","C3","F3","A3","C4","A3","F3","C3"], [("F2",4),("C3",4)],
         [(0,"C5",2),(2,"F5",2),(4,"E5",2),(6,"D5",2)],
         [(0,"A4",4),(4,"C5",4)], ["F3","A3","C4"], {}),
        (["E2","C3","G3","C4","E4","C4","G3","C3"], [("E2",4),("C3",4)],
         [(0,"E5",3),(3,"D5",1),(4,"C5",4)],
         [(0,"C5",4),(4,"G4",4)], ["C4","E4","G4"], {}),
        (["D3","A3","C4","F4","A3","C4","F4","A3"], [("D3",4),("A2",4)],
         [(0,"D5",2),(2,"F5",2),(4,"E5",2),(6,"D5",2)],
         [(0,"A4",4),(4,"A4",4)], ["D4","F4","A4"], {}),
        (["E2","B2","E3","Gs3","B3","D4","B3","Gs3"], [("E2",4),("B2",4)],
         [(0,"E5",4),(4,"Gs4",2),(6,"B4",2)],
         [(0,"B4",4),(4,"E4",4)], ["E3","Gs3","B3"], {}),
    ]

    sec_c = [
        (["D3","A3","D4","F4","A3","D4","F4","A3"], [("D3",4),("A2",4)],
         [(0,"F5",3),(3,"E5",1),(4,"D5",2),(6,"A4",2)],
         [(0,"D5",2),(2,"A4",2),(4,"F4",4)], ["D4","F4","A4"], {}),
        (["A2","E3","A3","C4","E4","C4","A3","E3"], [("A2",4),("E3",4)],
         [(0,"E5",3),(3,"D5",1),(4,"C5",2),(6,"A4",2)],
         [(0,"C5",2),(2,"A4",2),(4,"E4",4)], ["A3","C4","E4"], {}),
        (["F2","C3","F3","A3","C4","A3","F3","C3"], [("F2",4),("C3",4)],
         [(0,"C5",2),(2,"D5",2),(4,"E5",2),(6,"F5",2)],
         [(0,"A4",4),(4,"C5",4)], ["F3","A3","C4"], {}),
        (["E2","B2","E3","Gs3","D4","B3","Gs3","E3"], [("E2",4),("B2",4)],
         [(0,"E5",4),(4,"B4",2),(6,"D5",2)],
         [(0,"Gs4",4),(4,"E4",4)], ["E3","Gs3","D4"], {}),
        (["C3","G3","C4","E4","G4","E4","C4","G3"], [("C3",4),("G2",4)],
         [(0,"E5",2),(2,"G5",2),(4,"F5",2),(6,"E5",2)],
         [(0,"C5",4),(4,"C5",4)], ["C4","E4","G4"], {}),
        (["D3","A3","D4","F4","A3","D4","F4","A3"], [("D3",4),("A2",4)],
         [(0,"D5",2),(2,"F5",2),(4,"E5",2),(6,"D5",2)],
         [(0,"A4",4),(4,"A4",4)], ["D4","F4","A4"], {}),
        (["E2","A2","E3","C4","A3","E3","C4","A3"], [("E2",4),("A2",4)],
         [(0,"C5",4),(4,"A4",2),(6,"C5",2)],
         [(0,"E4",4),(4,"E4",4)], ["A3","C4","E4"], {}),
        (["E2","B2","E3","Gs3","B3","E4","B3","Gs3"], [("E2",4),("E2",4)],
         [(0,"B4",4),(4,"Gs4",2),(6,"B4",2)],
         [(0,"E4",4),(4,"E4",4)], ["E3","Gs3","B3"], {}),
    ]

    for b in sec_a:
        bars.append((b, False, 0.94))
    for b in sec_b:
        bars.append((b, False, 0.98))
    for b in sec_a:
        bars.append((b, True, 1.06))
    for b in sec_c:
        bars.append((b, True, 1.00))

    channels = [
        (0, GM["accordion"], 102, 56, 56, 26),    # Mediterranean Accordion Lead
        (1, GM["flute"], 86, 84, 65, 22),         # Sweet Flute Counter-Melody
        (2, GM["nylon_guitar"], 98, 32, 50, 14),  # Spanish Classical Nylon Guitar
        (3, GM["steel_guitar"], 66, 94, 48, 18),  # Mandolin-like sparkling accents
        (4, GM["cello"], 86, 70, 46, 12),         # Warm Cello
        (5, GM["slow_strings"], 60, 64, 72, 28),  # Soft Chamber String Pad
    ]

    events = []
    loop_sec = len(bars) * 8 * step
    for rep in range(2):
        offset = rep * loop_sec
        for b_idx, (bar, full, dyn) in enumerate(bars):
            arp, bass_list, lead_list, counter_list, pad, graces = bar
            t_bar = offset + b_idx * 8 * step

            for i, note_name in enumerate(arp):
                t = t_bar + i * step
                add_note(events, 2, N[note_name], t, step * 1.85, meter_vel(int(86 * dyn), i, 8), b_idx * 8 + i)
                if i in (0, 3, 6):
                    add_note(events, 3, N[note_name] + 12 if N[note_name] < 64 else N[note_name],
                             t, step * 1.1, meter_vel(int(56 * dyn), i, 8), b_idx * 8 + i + 1)

            for idx_b, (bn, bdur) in enumerate(bass_list):
                t = t_bar + idx_b * 4 * step
                add_note(events, 4, N[bn], t, bdur * step * 0.94, int(82 * dyn), b_idx * 2 + idx_b)

            if full or b_idx >= 8:
                pvel = int((50 if full else 32) * dyn)
                for pnote in pad:
                    add_note(events, 5, N[pnote], t_bar, 8 * step * 0.98, pvel)

            for s_idx, lname, ldur in lead_list:
                t = t_bar + s_idx * step
                if s_idx in graces:
                    add_note(events, 0, N[graces[s_idx]], max(0.0, t - 0.06), 0.06, int(72 * dyn))
                add_note(events, 0, N[lname], t, ldur * step * 0.92, meter_vel(int(92 * dyn), s_idx, 8), b_idx + s_idx)

            if full:
                for s_idx, cname, cdur in counter_list:
                    t = t_bar + s_idx * step
                    add_note(events, 1, N[cname], t, cdur * step * 0.92, meter_vel(int(76 * dyn), s_idx, 8), b_idx + s_idx)

            # Soft Mediterranean tambourine & shaker rhythm
            if full:
                add_note(events, 9, 54, t_bar + 2 * step, 0.12, int(48 * dyn))
                add_note(events, 9, 54, t_bar + 6 * step, 0.12, int(46 * dyn))
                add_note(events, 9, 70, t_bar + 4 * step, 0.10, int(44 * dyn))
            else:
                add_note(events, 9, 70, t_bar + 2 * step, 0.10, int(34 * dyn))
                add_note(events, 9, 70, t_bar + 6 * step, 0.10, int(34 * dyn))

    return channels, events, loop_sec


# ============================================================================
# 3. STORM TRACK: "Fury of the Strait" (Ch. 8-10, 32 bars, 4/4, D Harmonic Minor)
# Vivaldi / Uncharted Waters II Sea-Battle & Tempest Baroque Concerto:
# Church Organ + Driving Harpsichord + Urgent Strings + French Horn + Timpani!
# ============================================================================
def build_storm_events():
    step = 0.222  # Urgent driving Baroque allegro (~135 BPM eighth)
    bars = []

    sec_a = [
        (["D3","A3","F4","A3","D4","A3","F4","A3"], [("D2",2),("D2",2),("A2",2),("D2",2)],
         [(0,"D5",2),(2,"F5",1),(3,"E5",1),(4,"D5",2),(6,"A4",2)],
         [(0,"A4",4),(4,"F4",4)], ["D3","F3","A3"], "D2"),
        (["Bb2","F3","D4","F3","Bb3","F3","D4","F3"], [("Bb2",4),("F2",4)],
         [(0,"Bb4",2),(2,"D5",2),(4,"F5",2),(6,"D5",2)],
         [(0,"D5",4),(4,"Bb4",4)], ["Bb2","D3","F3"], "Bb2"),
        (["G2","D3","Bb3","D3","G3","D3","Bb3","D3"], [("G2",4),("D3",4)],
         [(0,"G5",2),(2,"F5",1),(3,"E5",1),(4,"D5",2),(6,"Bb4",2)],
         [(0,"Bb4",4),(4,"G4",4)], ["G3","Bb3","D4"], "G2"),
        (["A2","E3","Cs4","G3","E3","Cs4","E4","Cs4"], [("A2",4),("E2",4)],
         [(0,"Cs5",3),(3,"E5",1),(4,"A4",4)],
         [(0,"A4",4),(4,"E4",4)], ["A3","Cs4","E4"], "A2"),
        (["D3","A3","F4","A3","D4","F4","A4","F4"], [("D2",2),("D2",2),("A2",2),("D2",2)],
         [(0,"D5",2),(2,"F5",2),(4,"A5",3),(7,"G5",1)],
         [(0,"F5",4),(4,"D5",4)], ["D3","F3","A3"], "D2"),
        (["C3","G3","E4","G3","C4","G3","E4","G3"], [("C3",4),("G2",4)],
         [(0,"G5",2),(2,"E5",2),(4,"C5",2),(6,"E5",2)],
         [(0,"E5",4),(4,"C5",4)], ["C3","E3","G3"], "G2"),
        (["Bb2","F3","D4","F3","Bb3","F3","D4","F3"], [("Bb2",4),("F2",4)],
         [(0,"F5",2),(2,"D5",2),(4,"Bb4",2),(6,"D5",2)],
         [(0,"D5",4),(4,"Bb4",4)], ["Bb2","D3","F3"], "Bb2"),
        (["A2","E3","Cs4","A3","G3","E3","Cs4","E3"], [("A2",4),("E2",4)],
         [(0,"E5",4),(4,"Cs5",2),(6,"A4",2)],
         [(0,"Cs5",4),(4,"A4",4)], ["A3","Cs4","G4"], "A2"),
    ]

    sec_b = [
        (["G2","D3","Bb3","G3","D4","Bb3","G3","D3"], [("G2",2),("G2",2),("D3",4)],
         [(0,"Bb5",2),(2,"A5",1),(3,"G5",1),(4,"F5",2),(6,"D5",2)],
         [(0,"D5",4),(4,"Bb4",4)], ["G3","Bb3","D4"], "G2"),
        (["C3","G3","E4","C4","G3","E4","C4","G3"], [("C3",4),("G2",4)],
         [(0,"G5",2),(2,"F5",1),(3,"E5",1),(4,"C5",2),(6,"G5",2)],
         [(0,"E5",4),(4,"C5",4)], ["C3","E3","G3"], "G2"),
        (["F2","C3","A3","F3","C4","A3","F3","C3"], [("F2",4),("C3",4)],
         [(0,"A5",2),(2,"G5",1),(3,"F5",1),(4,"C5",2),(6,"F5",2)],
         [(0,"F5",4),(4,"A4",4)], ["F3","A3","C4"], "F2"),
        (["D3","A3","F4","D4","A3","F3","A3","D4"], [("D2",4),("A2",4)],
         [(0,"F5",2),(2,"E5",1),(3,"D5",1),(4,"A4",4)],
         [(0,"D5",4),(4,"F4",4)], ["D3","F3","A3"], "D2"),
        (["G2","D3","Bb3","D4","G3","D4","Bb3","D3"], [("G2",2),("G2",2),("D3",4)],
         [(0,"G5",2),(2,"Bb5",2),(4,"A5",2),(6,"G5",2)],
         [(0,"D5",4),(4,"D5",4)], ["G3","Bb3","D4"], "G2"),
        (["E2","Bb2","G3","D4","E3","Bb3","G3","E3"], [("E2",4),("Bb2",4)],
         [(0,"F5",2),(2,"E5",2),(4,"D5",2),(6,"Bb4",2)],
         [(0,"Bb4",4),(4,"G4",4)], ["E3","G3","Bb3"], "E2"),
        (["A2","E3","Cs4","E4","A3","E4","Cs4","E3"], [("A2",2),("A2",2),("E3",4)],
         [(0,"E5",2),(2,"A5",2),(4,"G5",2),(6,"F5",2)],
         [(0,"Cs5",4),(4,"E5",4)], ["A3","Cs4","E4"], "A2"),
        (["A2","E3","G3","Cs4","E4","Cs4","G3","E3"], [("A2",4),("E2",4)],
         [(0,"E5",3),(3,"Cs5",1),(4,"A4",2),(6,"Cs5",2)],
         [(0,"Cs5",4),(4,"G4",4)], ["A3","Cs4","G4"], "A2"),
    ]

    sec_c = [
        (["Bb2","F3","D4","F4","Bb3","F4","D4","F3"], [("Bb2",2),("Bb2",2),("F2",4)],
         [(0,"F5",2),(2,"Bb5",2),(4,"A5",2),(6,"G5",2)],
         [(0,"D5",4),(4,"F5",4)], ["Bb2","D3","F3"], "Bb2"),
        (["C3","G3","E4","G4","C4","G4","E4","G3"], [("C3",2),("C3",2),("G2",4)],
         [(0,"G5",2),(2,"A5",1),(3,"G5",1),(4,"E5",2),(6,"C5",2)],
         [(0,"E5",4),(4,"C5",4)], ["C3","E3","G3"], "G2"),
        (["D3","A3","F4","A4","D4","A4","F4","A3"], [("D2",2),("D2",2),("A2",4)],
         [(0,"A5",3),(3,"G5",1),(4,"F5",2),(6,"D5",2)],
         [(0,"F5",4),(4,"D5",4)], ["D3","F3","A3"], "D2"),
        (["G2","D3","Bb3","D4","G3","D4","Bb3","D3"], [("G2",2),("G2",2),("D3",4)],
         [(0,"G5",2),(2,"F5",2),(4,"E5",2),(6,"D5",2)],
         [(0,"Bb4",4),(4,"G4",4)], ["G3","Bb3","D4"], "G2"),
        (["A2","D3","F3","A3","D4","A3","F3","D3"], [("A2",4),("D3",4)],
         [(0,"D5",2),(2,"F5",2),(4,"A5",2),(6,"F5",2)],
         [(0,"A4",4),(4,"D5",4)], ["D3","F3","A3"], "A2"),
        (["Bb2","F3","D4","F3","Bb3","F3","D4","F3"], [("Bb2",4),("F2",4)],
         [(0,"G5",2),(2,"F5",2),(4,"D5",2),(6,"Bb4",2)],
         [(0,"D5",4),(4,"Bb4",4)], ["Bb2","D3","F3"], "Bb2"),
        (["A2","E3","Cs4","E4","A3","E4","Cs4","E3"], [("A2",4),("E2",4)],
         [(0,"E5",2),(2,"G5",2),(4,"F5",2),(6,"E5",2)],
         [(0,"Cs5",4),(4,"A4",4)], ["A3","Cs4","E4"], "A2"),
        (["A2","E3","G3","Cs4","E4","Cs4","G3","E3"], [("A2",4),("E2",4)],
         [(0,"Cs5",4),(4,"E5",2),(6,"A4",2)],
         [(0,"A4",4),(4,"G4",4)], ["A3","Cs4","G4"], "A2"),
    ]

    for b in sec_a:
        bars.append((b, False, 0.96))
    for b in sec_b:
        bars.append((b, True, 1.04))
    for b in sec_a:
        bars.append((b, True, 1.08))
    for b in sec_c:
        bars.append((b, True, 1.06))

    channels = [
        (0, GM["church_organ"], 96, 56, 68, 22),  # Baroque Church Organ Lead
        (1, GM["french_horn"], 86, 82, 65, 20),   # Heroic French Horn Counter
        (2, GM["harpsi"], 84, 30, 50, 12),        # Driving Harpsichord Ostinato
        (3, GM["cello"], 96, 72, 52, 12),         # Deep Cello
        (4, GM["strings"], 82, 64, 72, 28),       # Urgent Minor String Ensemble
        (5, GM["timpani"], 104, 48, 65, 8),       # Tuned Orchestral Timpani
    ]

    events = []
    loop_sec = len(bars) * 8 * step
    for rep in range(2):
        offset = rep * loop_sec
        for b_idx, (bar, full, dyn) in enumerate(bars):
            arp, bass_list, lead_list, counter_list, pad, timp_note = bar
            t_bar = offset + b_idx * 8 * step

            for i, note_name in enumerate(arp):
                t = t_bar + i * step
                add_note(events, 2, N[note_name], t, step * 1.25, meter_vel(int(80 * dyn), i, 8), b_idx * 8 + i)

            b_step = 0
            for bn, bdur in bass_list:
                t = t_bar + b_step * step
                add_note(events, 3, N[bn], t, bdur * step * 0.92, int(92 * dyn), b_idx + b_step)
                b_step += bdur

            for pnote in pad:
                add_note(events, 4, N[pnote], t_bar, 8 * step * 0.97, int((66 if full else 50) * dyn))

            for s_idx, lname, ldur in lead_list:
                t = t_bar + s_idx * step
                add_note(events, 0, N[lname], t, ldur * step * 0.93, meter_vel(int(92 * dyn), s_idx, 8), b_idx + s_idx)

            if full:
                for s_idx, cname, cdur in counter_list:
                    t = t_bar + s_idx * step
                    add_note(events, 1, N[cname], t, cdur * step * 0.94, meter_vel(int(82 * dyn), s_idx, 8), b_idx + s_idx)

            # Orchestral Timpani hits
            add_note(events, 5, N[timp_note], t_bar, 0.55, int(96 * dyn))
            if full:
                add_note(events, 5, N[timp_note], t_bar + 4 * step, 0.45, int(86 * dyn))
                add_note(events, 5, N[timp_note], t_bar + 6 * step, 0.35, int(78 * dyn))
                add_note(events, 9, 54, t_bar + 2 * step, 0.10, int(48 * dyn))
                add_note(events, 9, 54, t_bar + 6 * step, 0.10, int(52 * dyn))

    return channels, events, loop_sec


# ============================================================================
# 4. ENDLESS SEA TRACK: "Voyage to the New World" (Ch. 11-14, 32 bars, 3/4, Eb Major)
# Grand Uncharted Waters IV Symphonic Finale:
# French Horn + Lush String Ensemble + Orchestral Harp + Celestial Flute + Timpani!
# ============================================================================
def build_endless_events():
    step = 0.268  # Majestic 3/4 symphonic waltz
    bars = []

    sec_a = [
        (["Eb3","Bb3","G4","Eb4","Bb3","G4"], [("Eb2",3),("Bb2",3)],
         [(0,"Bb4",2),(2,"Eb5",1),(3,"G5",2),(5,"F5",1)],
         [(0,"G5",3),(3,"Bb5",2),(5,"Ab5",1)], ["Eb3","G3","Bb3"], "Eb2"),
        (["D3","Bb3","F4","D4","Bb3","F4"], [("D3",3),("Bb2",3)],
         [(0,"F5",3),(3,"D5",2),(5,"Bb4",1)],
         [(0,"Bb5",3),(3,"F5",3)], ["D3","F3","Bb3"], "Bb2"),
        (["C3","G3","Eb4","C4","G3","Eb4"], [("C3",3),("G2",3)],
         [(0,"C5",2),(2,"Eb5",1),(3,"G5",2),(5,"F5",1)],
         [(0,"Eb5",3),(3,"Bb5",2),(5,"Ab5",1)], ["C3","Eb3","G3"], "C3"),
        (["G2","D3","Bb3","G3","D3","Bb3"], [("G2",3),("D3",3)],
         [(0,"D5",3),(3,"Bb4",2),(5,"G4",1)],
         [(0,"G5",3),(3,"D5",3)], ["G3","Bb3","D4"], "G2"),
        (["Ab2","Eb3","C4","Ab3","Eb3","C4"], [("Ab2",3),("Eb3",3)],
         [(0,"Ab4",2),(2,"C5",1),(3,"Eb5",2),(5,"F5",1)],
         [(0,"Eb5",3),(3,"Ab5",2),(5,"G5",1)], ["Ab3","C4","Eb4"], "Ab2"),
        (["G2","Eb3","Bb3","G3","Eb3","Bb3"], [("G2",3),("Eb3",3)],
         [(0,"G5",3),(3,"Eb5",2),(5,"Bb4",1)],
         [(0,"Bb5",3),(3,"G5",3)], ["G3","Bb3","Eb4"], "Eb2"),
        (["F2","C3","Ab3","Eb4","C4","Ab3"], [("F2",3),("C3",3)],
         [(0,"C5",2),(2,"D5",1),(3,"Eb5",2),(5,"C5",1)],
         [(0,"Ab5",3),(3,"G5",2),(5,"F5",1)], ["F3","Ab3","C4"], "F2"),
        (["Bb2","F3","D4","Ab3","F3","D4"], [("Bb2",3),("F2",3)],
         [(0,"D5",3),(3,"F5",2),(5,"Bb4",1)],
         [(0,"F5",3),(3,"D5",3)], ["Bb3","D4","F4"], "Bb2"),
    ]

    sec_b = [
        (["C3","G3","Eb4","G4","Eb4","G3"], [("C3",3),("G2",3)],
         [(0,"G5",2),(2,"Ab5",1),(3,"Bb5",2),(5,"G5",1)],
         [(0,"Eb5",3),(3,"G5",3)], ["C3","Eb3","G3"], "C3"),
        (["Ab2","Eb3","C4","Eb4","C4","Eb3"], [("Ab2",3),("Eb3",3)],
         [(0,"Ab5",2),(2,"G5",1),(3,"F5",2),(5,"Eb5",1)],
         [(0,"C5",3),(3,"Ab5",3)], ["Ab3","C4","Eb4"], "Ab2"),
        (["Bb2","F3","D4","F4","D4","F3"], [("Bb2",3),("F2",3)],
         [(0,"F5",2),(2,"G5",1),(3,"Ab5",2),(5,"F5",1)],
         [(0,"D5",3),(3,"F5",3)], ["Bb3","D4","F4"], "Bb2"),
        (["Eb3","Bb3","G4","Eb4","Bb3","G4"], [("Eb2",3),("Bb2",3)],
         [(0,"G5",3),(3,"Eb5",2),(5,"Bb4",1)],
         [(0,"Bb5",3),(3,"G5",3)], ["Eb3","G3","Bb3"], "Eb2"),
        (["Ab2","Eb3","C4","Ab4","Eb4","C4"], [("Ab2",3),("Eb3",3)],
         [(0,"C5",2),(2,"Eb5",1),(3,"Ab5",2),(5,"G5",1)],
         [(0,"Ab4",3),(3,"C5",3)], ["Ab3","C4","Eb4"], "Ab2"),
        (["G2","Eb3","Bb3","G4","Eb4","Bb3"], [("G2",3),("Eb3",3)],
         [(0,"G5",2),(2,"F5",1),(3,"Eb5",2),(5,"C5",1)],
         [(0,"Bb4",3),(3,"G4",3)], ["G3","Bb3","Eb4"], "Eb2"),
        (["F2","C3","Ab3","Eb4","C4","Ab3"], [("F2",3),("C3",3)],
         [(0,"F5",2),(2,"Eb5",1),(3,"D5",2),(5,"C5",1)],
         [(0,"Ab4",3),(3,"C5",3)], ["F3","Ab3","C4"], "F2"),
        (["Bb2","F3","D4","Ab3","F3","Bb2"], [("Bb2",3),("F2",3)],
         [(0,"D5",3),(3,"F5",2),(5,"Bb4",1)],
         [(0,"Bb4",3),(3,"D5",3)], ["Bb3","D4","F4"], "Bb2"),
    ]

    sec_c = [
        (["Ab2","Eb3","C4","Ab4","Eb4","C4"], [("Ab2",3),("Eb3",3)],
         [(0,"Eb5",2),(2,"F5",1),(3,"G5",2),(5,"Bb5",1)],
         [(0,"C5",3),(3,"Eb5",3)], ["Ab3","C4","Eb4"], "Ab2"),
        (["Bb2","F3","D4","Bb4","F4","D4"], [("Bb2",3),("F2",3)],
         [(0,"Bb5",2),(2,"G5",1),(3,"F5",2),(5,"D5",1)],
         [(0,"F5",3),(3,"D5",3)], ["Bb3","D4","F4"], "Bb2"),
        (["C3","G3","Eb4","C5","G4","Eb4"], [("C3",3),("G2",3)],
         [(0,"G5",2),(2,"F5",1),(3,"Eb5",2),(5,"C5",1)],
         [(0,"Eb5",3),(3,"C5",3)], ["C3","Eb3","G3"], "C3"),
        (["G2","D3","Bb3","G4","D4","Bb3"], [("G2",3),("D3",3)],
         [(0,"D5",3),(3,"G5",2),(5,"F5",1)],
         [(0,"Bb4",3),(3,"D5",3)], ["G3","Bb3","D4"], "G2"),
        (["Ab2","Eb3","C4","Ab4","Eb4","C4"], [("Ab2",3),("Eb3",3)],
         [(0,"Eb5",2),(2,"C5",1),(3,"Ab5",2),(5,"G5",1)],
         [(0,"C5",3),(3,"Eb5",3)], ["Ab3","C4","Eb4"], "Ab2"),
        (["G2","Eb3","Bb3","G4","Eb4","Bb3"], [("G2",3),("Eb3",3)],
         [(0,"G5",3),(3,"Eb5",2),(5,"C5",1)],
         [(0,"Bb4",3),(3,"G4",3)], ["G3","Bb3","Eb4"], "Eb2"),
        (["F2","C3","Ab3","Eb4","C4","Ab3"], [("F2",3),("C3",3)],
         [(0,"F5",2),(2,"Eb5",1),(3,"D5",2),(5,"C5",1)],
         [(0,"Ab4",3),(3,"C5",3)], ["F3","Ab3","C4"], "F2"),
        (["Bb2","F3","D4","Ab3","F3","Bb2"], [("Bb2",3),("F2",3)],
         [(0,"D5",3),(3,"F5",2),(5,"Bb4",1)],
         [(0,"Bb4",3),(3,"D5",3)], ["Bb3","D4","F4"], "Bb2"),
    ]

    for b in sec_a:
        bars.append((b, False, 0.94))
    for b in sec_b:
        bars.append((b, True, 1.04))
    for b in sec_a:
        bars.append((b, True, 1.08))
    for b in sec_c:
        bars.append((b, True, 1.05))

    channels = [
        (0, GM["french_horn"], 104, 56, 72, 24),  # Noble French Horn Lead
        (1, GM["flute"], 88, 86, 72, 24),         # Celestial Flute Descant
        (2, GM["harp"], 92, 32, 68, 22),          # Orchestral Harp Sweeps
        (3, GM["cello"], 88, 72, 54, 14),         # Warm Cello
        (4, GM["strings"], 76, 64, 78, 32),       # Lush Orchestral Strings
        (5, GM["timpani"], 92, 46, 68, 8),        # Symphonic Timpani
    ]

    events = []
    loop_sec = len(bars) * 6 * step
    for rep in range(2):
        offset = rep * loop_sec
        for b_idx, (bar, full, dyn) in enumerate(bars):
            arp, bass_list, lead_list, counter_list, pad, timp_note = bar
            t_bar = offset + b_idx * 6 * step

            for i, note_name in enumerate(arp):
                t = t_bar + i * step
                add_note(events, 2, N[note_name], t, step * 2.2, meter_vel(int(82 * dyn), i, 6), b_idx * 6 + i)

            for idx_b, (bn, bdur) in enumerate(bass_list):
                t = t_bar + idx_b * 3 * step
                add_note(events, 3, N[bn], t, bdur * step * 0.95, int(84 * dyn), b_idx * 2 + idx_b)

            for pnote in pad:
                add_note(events, 4, N[pnote], t_bar, 6 * step * 0.99, int((68 if full else 54) * dyn))

            for s_idx, lname, ldur in lead_list:
                t = t_bar + s_idx * step
                add_note(events, 0, N[lname], t, ldur * step * 0.95, meter_vel(int(96 * dyn), s_idx, 6), b_idx + s_idx)

            if full:
                for s_idx, cname, cdur in counter_list:
                    t = t_bar + s_idx * step
                    add_note(events, 1, N[cname], t, cdur * step * 0.94, meter_vel(int(78 * dyn), s_idx, 6), b_idx + s_idx)
                if b_idx % 2 == 0:
                    add_note(events, 5, N[timp_note], t_bar, 0.7, int(84 * dyn))

    return channels, events, loop_sec


def render_track(name: str, builder):
    channels, events, loop_sec = builder()
    renderer = FluidRenderer(SF2_PATH, SAMPLE_RATE)
    try:
        for ch, prog, vol, pan, rev, cho in channels:
            renderer.setup_channel(ch, prog, vol, pan, rev, cho)
        # Setup percussion channel 9 (bank 128 in GM SoundFont)
        renderer.setup_channel(9, 0, 88, 64, 48, 8, bank=128)
        # Render 2 loops continuously and slice strictly Loop 2 so reverb tail wraps seamlessly!
        audio_2x = renderer.render_events(events, loop_sec * 2.0 + 0.2)
    finally:
        renderer.close()

    n_loop = int(round(loop_sec * SAMPLE_RATE))
    loop_audio = audio_2x[n_loop : n_loop * 2].copy()

    # Smooth 8ms loop-boundary crossfade to guarantee zero click on repeat
    xf = int(0.008 * SAMPLE_RATE)
    fade = np.linspace(0.0, 1.0, xf, dtype=np.float32)[:, None]
    tail_after = audio_2x[n_loop * 2 : n_loop * 2 + xf]
    if len(tail_after) == xf:
        loop_audio[:xf] = loop_audio[:xf] * fade + tail_after * (1.0 - fade)

    # Peak-normalize to -1.5 dBFS for crisp, consistent volume across all 4 tracks
    peak = float(np.max(np.abs(loop_audio)))
    if peak > 1e-6:
        target = 10 ** (-1.5 / 20.0)
        loop_audio *= target / peak

    pcm = np.clip(loop_audio * 32767.0, -32768, 32767).astype(np.int16)

    os.makedirs(OUT_DIR, exist_ok=True)
    out_mp3 = os.path.join(OUT_DIR, f"{name}.mp3")
    with tempfile.NamedTemporaryFile(suffix=".wav", delete=False) as tmp:
        wav_path = tmp.name
    try:
        with wave.open(wav_path, "wb") as wf:
            wf.setnchannels(2)
            wf.setsampwidth(2)
            wf.setframerate(SAMPLE_RATE)
            wf.writeframes(pcm.tobytes())
        subprocess.run(
            [
                "ffmpeg", "-y", "-loglevel", "error",
                "-i", wav_path,
                "-c:a", "libmp3lame", "-b:a", "80k", "-joint_stereo", "1",
                out_mp3,
            ],
            check=True,
        )
    finally:
        if os.path.exists(wav_path):
            os.remove(wav_path)

    size_kb = os.path.getsize(out_mp3) / 1024.0
    print(f"Rendered {name}.mp3: {loop_sec:.2f}s seamless loop, {size_kb:.1f} KB (peak={peak:.3f})")


# ============================================================================
# 5. DATA ISLES TRACK: "Nordic Trade Isles" (Ch. 6-7, 32 bars, 4/4, F Major / D Minor)
# Classic Uncharted Waters II/IV Amsterdam / Hanseatic Baroque Gavotte:
# Crisp Harpsichord + Recorder & Oboe dialogue + Pizzicato Strings + Cello!
# ============================================================================
def build_isles_events():
    step = 0.258  # Crisp jaunty Baroque chamber gavotte (~116 BPM eighth)
    bars = []

    sec_a = [
        (["F3","C4","A3","F4","C4","A3","F4","C4"], [("F2",4),("C3",4)],
         [(0,"C5",2),(2,"F5",2),(4,"A5",2),(6,"G5",1),(7,"F5",1)],
         [(0,"A4",4),(4,"F5",2),(6,"E5",2)], ["F3","A3","C4"]),
        (["C3","G3","E4","C4","G3","E4","C4","G3"], [("C3",4),("G2",4)],
         [(0,"G5",2),(2,"E5",2),(4,"C5",2),(6,"D5",1),(7,"E5",1)],
         [(0,"E5",2),(2,"C5",2),(4,"G4",4)], ["C3","E3","G3"]),
        (["D3","A3","F4","D4","A3","F4","D4","A3"], [("D2",4),("A2",4)],
         [(0,"F5",2),(2,"D5",2),(4,"A4",2),(6,"D5",2)],
         [(0,"D5",2),(2,"A4",2),(4,"F4",4)], ["D3","F3","A3"]),
        (["A2","E3","C4","A3","E3","C4","A3","E3"], [("A2",4),("E2",4)],
         [(0,"E5",3),(3,"D5",1),(4,"C5",4)],
         [(0,"C5",4),(4,"A4",4)], ["A2","C3","E3"]),
        (["Bb2","F3","D4","Bb3","F3","D4","Bb3","F3"], [("Bb2",4),("F2",4)],
         [(0,"D5",2),(2,"F5",2),(4,"Bb5",2),(6,"A5",1),(7,"G5",1)],
         [(0,"Bb4",2),(2,"D5",2),(4,"F5",4)], ["Bb2","D3","F3"]),
        (["F3","C4","A3","F4","C4","A3","F4","C4"], [("A2",4),("F2",4)],
         [(0,"A5",2),(2,"F5",2),(4,"C5",2),(6,"F5",2)],
         [(0,"F5",2),(2,"C5",2),(4,"A4",4)], ["F3","A3","C4"]),
        (["G2","D3","Bb3","G3","D3","Bb3","G3","D3"], [("G2",4),("D3",4)],
         [(0,"G5",2),(2,"F5",1),(3,"E5",1),(4,"D5",2),(6,"Bb4",2)],
         [(0,"Bb4",4),(4,"G4",4)], ["G3","Bb3","D4"]),
        (["C3","G3","E4","Bb3","G3","E4","C4","G3"], [("C3",4),("G2",4)],
         [(0,"C5",4),(4,"E5",2),(6,"G5",2)],
         [(0,"G4",4),(4,"C5",4)], ["C3","E3","G3"]),
    ]

    sec_b = [
        (["D3","A3","F4","D4","A3","F4","D4","A3"], [("D2",4),("A2",4)],
         [(0,"A5",2),(2,"G5",1),(3,"F5",1),(4,"E5",2),(6,"D5",2)],
         [(0,"F5",4),(4,"A4",4)], ["D3","F3","A3"]),
        (["A2","E3","Cs4","A3","E3","Cs4","A3","E3"], [("A2",4),("E2",4)],
         [(0,"E5",2),(2,"Cs5",2),(4,"A4",2),(6,"Cs5",2)],
         [(0,"Cs5",4),(4,"E4",4)], ["A2","Cs3","E3"]),
        (["Bb2","F3","D4","Bb3","F3","D4","Bb3","F3"], [("Bb2",4),("F2",4)],
         [(0,"D5",2),(2,"F5",2),(4,"G5",2),(6,"F5",2)],
         [(0,"Bb4",4),(4,"D5",4)], ["Bb2","D3","F3"]),
        (["F3","C4","A3","F4","C4","A3","F4","C4"], [("F2",4),("C3",4)],
         [(0,"F5",3),(3,"E5",1),(4,"C5",4)],
         [(0,"C5",4),(4,"A4",4)], ["F3","A3","C4"]),
        (["G2","D3","Bb3","G3","D3","Bb3","G3","D3"], [("G2",4),("D3",4)],
         [(0,"G5",2),(2,"A5",1),(3,"Bb5",1),(4,"A5",2),(6,"G5",2)],
         [(0,"D5",4),(4,"D5",4)], ["G3","Bb3","D4"]),
        (["D3","A3","F4","D4","A3","F4","D4","A3"], [("D2",4),("A2",4)],
         [(0,"F5",2),(2,"E5",1),(3,"D5",1),(4,"A4",4)],
         [(0,"D5",4),(4,"F4",4)], ["D3","F3","A3"]),
        (["G2","D3","Bb3","G3","E3","C4","G3","E3"], [("G2",4),("C3",4)],
         [(0,"Bb4",2),(2,"D5",2),(4,"E5",2),(6,"G5",2)],
         [(0,"G4",4),(4,"C5",4)], ["G3","Bb3","C4"]),
        (["C3","G3","E4","C4","Bb3","G3","E3","C3"], [("C3",4),("G2",4)],
         [(0,"G5",4),(4,"E5",2),(6,"C5",2)],
         [(0,"E5",4),(4,"G4",4)], ["C3","E3","Bb3"]),
    ]

    for b in sec_a:
        bars.append((b, False, 0.95))
    for b in sec_b:
        bars.append((b, True, 1.02))
    for b in sec_a:
        bars.append((b, True, 1.06))
    for b in sec_b:
        bars.append((b, True, 0.98))

    channels = [
        (0, GM["recorder"], 108, 56, 58, 18),     # Crisp Baroque Recorder Lead
        (1, GM["oboe"], 86, 84, 56, 16),          # Counterpoint Oboe
        (2, GM["harpsi"], 92, 30, 48, 14),        # Amsterdam Harpsichord
        (3, GM["pizzicato"], 92, 92, 46, 10),     # Bouncy Pizzicato Strings
        (4, GM["cello"], 90, 70, 46, 12),         # Bowed Cello
        (5, GM["strings"], 62, 64, 68, 24),       # Chamber Strings Pad
    ]

    events = []
    loop_sec = len(bars) * 8 * step
    for rep in range(2):
        offset = rep * loop_sec
        for b_idx, (bar, full, dyn) in enumerate(bars):
            arp, bass_list, lead_list, counter_list, pad = bar
            t_bar = offset + b_idx * 8 * step

            for i, note_name in enumerate(arp):
                t = t_bar + i * step
                add_note(events, 2, N[note_name], t, step * 1.35, meter_vel(int(82 * dyn), i, 8), b_idx * 8 + i)
                if i % 2 == 0:
                    add_note(events, 3, N[note_name], t, step * 0.9, meter_vel(int(84 * dyn), i, 8), b_idx * 8 + i)

            for idx_b, (bn, bdur) in enumerate(bass_list):
                t = t_bar + idx_b * 4 * step
                add_note(events, 4, N[bn], t, bdur * step * 0.92, int(86 * dyn), b_idx * 2 + idx_b)

            if full:
                for pnote in pad:
                    add_note(events, 5, N[pnote], t_bar, 8 * step * 0.97, int(52 * dyn))

            for s_idx, lname, ldur in lead_list:
                t = t_bar + s_idx * step
                add_note(events, 0, N[lname], t, ldur * step * 0.91, meter_vel(int(98 * dyn), s_idx, 8), b_idx + s_idx)

            oboe_scale = 0.95 if full else 0.58
            for s_idx, cname, cdur in counter_list:
                t = t_bar + s_idx * step
                add_note(events, 1, N[cname], t, cdur * step * 0.91, meter_vel(int(78 * dyn * oboe_scale), s_idx, 8), b_idx + s_idx)

            # Crisp Baroque Gavotte triangle & light tambourine
            if full:
                add_note(events, 9, 54, t_bar + 2 * step, 0.10, int(46 * dyn))
                add_note(events, 9, 54, t_bar + 6 * step, 0.10, int(46 * dyn))
                if b_idx % 2 == 0:
                    add_note(events, 9, 81, t_bar, 0.22, int(42 * dyn))

    return channels, events, loop_sec


# ============================================================================
# 6. ORIENTAL / SILK ROAD HARBOR TRACK: "Port of the Eastern Sea"
# (In-Island Ch. 11-14, 32 bars, 4/4, D Major Pentatonic / Mixolydian)
# Iconic Uncharted Waters IV East-Asia / Silk-Road Port Theme:
# Real Koto + Orchestral Harp + Bamboo/Pan Flute + Lush Strings + Woodblock/Bell!
# ============================================================================
def build_orient_events():
    step = 0.295  # Serene, luminous Eastern Harbor 4/4 pulse (~102 BPM eighth)
    bars = []

    # Pure D major pentatonic (D E F# A B) with warm Mixolydian color!
    sec_a = [
        (["D3","A3","D4","E4","Fs4","A4","E4","A3"], [("D2",4),("A2",4)],
         [(0,"A5",3),(3,"B5",1),(4,"A5",2),(6,"Fs5",2)],
         [(0,"Fs5",4),(4,"D5",4)], ["D3","Fs3","A3"]),
        (["B2","Fs3","B3","D4","E4","Fs4","D4","Fs3"], [("B2",4),("Fs2",4)],
         [(0,"E5",2),(2,"Fs5",2),(4,"D5",4)],
         [(0,"B4",4),(4,"B4",4)], ["B2","D3","Fs3"]),
        (["G2","D3","G3","A3","B3","D4","B3","D3"], [("G2",4),("D3",4)],
         [(0,"B4",2),(2,"D5",2),(4,"E5",2),(6,"Fs5",2)],
         [(0,"G4",4),(4,"B4",4)], ["G3","B3","D4"]),
        (["A2","E3","A3","B3","D4","E4","B3","E3"], [("A2",4),("E2",4)],
         [(0,"E5",4),(4,"A4",2),(6,"B4",2)],
         [(0,"A4",4),(4,"E4",4)], ["A2","D3","E3"]),
        (["D3","A3","D4","Fs4","A4","Fs4","E4","A3"], [("D2",4),("A2",4)],
         [(0,"D5",2),(2,"E5",2),(4,"Fs5",3),(7,"A5",1)],
         [(0,"A4",4),(4,"D5",4)], ["D3","Fs3","A3"]),
        (["G2","D3","G3","B3","D4","B3","A3","D3"], [("G2",4),("D3",4)],
         [(0,"B5",2),(2,"A5",2),(4,"Fs5",2),(6,"E5",2)],
         [(0,"D5",4),(4,"B4",4)], ["G3","B3","D4"]),
        (["E2","B2","E3","Fs3","A3","B3","A3","Fs3"], [("E2",4),("B2",4)],
         [(0,"Fs5",2),(2,"E5",2),(4,"D5",2),(6,"B4",2)],
         [(0,"B4",4),(4,"G4",4)], ["E3","A3","B3"]),
        (["A2","E3","A3","D4","E4","A4","E4","A3"], [("A2",4),("E2",4)],
         [(0,"E5",4),(4,"Fs5",2),(6,"E5",2)],
         [(0,"A4",4),(4,"A4",4)], ["A2","D3","E3"]),
    ]

    sec_b = [
        (["G2","D3","G3","B3","D4","Fs4","D4","B3"], [("G2",4),("D3",4)],
         [(0,"B5",3),(3,"A5",1),(4,"Fs5",2),(6,"D5",2)],
         [(0,"G5",4),(4,"D5",4)], ["G3","B3","D4"]),
        (["D3","A3","D4","Fs4","A4","B4","A4","Fs4"], [("D2",4),("A2",4)],
         [(0,"Fs5",2),(2,"A5",2),(4,"D5",4)],
         [(0,"D5",4),(4,"A4",4)], ["D3","Fs3","A3"]),
        (["B2","Fs3","B3","D4","Fs4","A4","Fs4","D4"], [("B2",4),("Fs2",4)],
         [(0,"E5",2),(2,"Fs5",2),(4,"A5",2),(6,"Fs5",2)],
         [(0,"B4",4),(4,"D5",4)], ["B2","D3","Fs3"]),
        (["A2","E3","A3","B3","E4","Fs4","E4","B3"], [("A2",4),("E2",4)],
         [(0,"E5",4),(4,"D5",2),(6,"B4",2)],
         [(0,"A4",4),(4,"E4",4)], ["A2","D3","E3"]),
        (["G2","D3","G3","A3","B3","D4","B3","A3"], [("G2",4),("D3",4)],
         [(0,"D5",2),(2,"E5",2),(4,"Fs5",2),(6,"A5",2)],
         [(0,"B4",4),(4,"D5",4)], ["G3","B3","D4"]),
        (["E2","B2","E3","G3","B3","D4","B3","G3"], [("E2",4),("B2",4)],
         [(0,"B5",2),(2,"A5",2),(4,"Fs5",2),(6,"E5",2)],
         [(0,"G5",4),(4,"B4",4)], ["E3","G3","B3"]),
        (["A2","E3","A3","D4","E4","Fs4","E4","D4"], [("A2",4),("E2",4)],
         [(0,"Fs5",2),(2,"E5",2),(4,"D5",2),(6,"B4",2)],
         [(0,"A4",4),(4,"A4",4)], ["A2","D3","E3"]),
        (["D3","A3","D4","E4","Fs4","A4","Fs4","D4"], [("D2",4),("A2",4)],
         [(0,"D5",4),(4,"E5",2),(6,"Fs5",2)],
         [(0,"A4",4),(4,"A4",4)], ["D3","Fs3","A3"]),
    ]

    for b in sec_a:
        bars.append((b, False, 0.94))
    for b in sec_b:
        bars.append((b, True, 1.02))
    for b in sec_a:
        bars.append((b, True, 1.05))
    for b in sec_b:
        bars.append((b, True, 0.98))

    channels = [
        (0, GM["flute"], 108, 56, 70, 22),        # Silk-Road Bamboo-style Flute Lead
        (1, GM["pan_flute"], 78, 84, 72, 24),     # Breathy Eastern Counter-Flute
        (2, GM["koto"], 96, 30, 56, 16),          # Plucked Koto / Guzheng Arpeggio
        (3, GM["harp"], 84, 92, 66, 20),          # Shimmering Harp
        (4, GM["cello"], 84, 70, 52, 12),         # Warm Erhu/Cello Bass
        (5, GM["slow_strings"], 62, 64, 76, 30),  # Luminous Silk-Road Strings
    ]

    events = []
    loop_sec = len(bars) * 8 * step
    for rep in range(2):
        offset = rep * loop_sec
        for b_idx, (bar, full, dyn) in enumerate(bars):
            arp, bass_list, lead_list, counter_list, pad = bar
            t_bar = offset + b_idx * 8 * step

            for i, note_name in enumerate(arp):
                t = t_bar + i * step
                add_note(events, 2, N[note_name], t, step * 1.8, meter_vel(int(88 * dyn), i, 8), b_idx * 8 + i)
                if i in (0, 3, 6):
                    add_note(events, 3, N[note_name] + 12 if N[note_name] < 66 else N[note_name],
                             t, step * 2.2, meter_vel(int(72 * dyn), i, 8), b_idx * 8 + i + 2)

            for idx_b, (bn, bdur) in enumerate(bass_list):
                t = t_bar + idx_b * 4 * step
                add_note(events, 4, N[bn], t, bdur * step * 0.95, int(82 * dyn), b_idx * 2 + idx_b)

            pvel = int((56 if full else 36) * dyn)
            for pnote in pad:
                add_note(events, 5, N[pnote], t_bar, 8 * step * 0.99, pvel)

            for s_idx, lname, ldur in lead_list:
                t = t_bar + s_idx * step
                add_note(events, 0, N[lname], t, ldur * step * 0.94, meter_vel(int(98 * dyn), s_idx, 8), b_idx + s_idx)

            if full:
                for s_idx, cname, cdur in counter_list:
                    t = t_bar + s_idx * step
                    add_note(events, 1, N[cname], t, cdur * step * 0.93, meter_vel(int(72 * dyn), s_idx, 8), b_idx + s_idx)

            # Subtle Eastern Woodblock (76/77) & Bell/Triangle (81) accents
            add_note(events, 9, 77, t_bar + 2 * step, 0.08, int(44 * dyn))
            if full:
                add_note(events, 9, 76, t_bar + 6 * step, 0.08, int(42 * dyn))
                if b_idx % 4 == 0:
                    add_note(events, 9, 81, t_bar, 0.35, int(46 * dyn))

    return channels, events, loop_sec


def main():
    render_track("sea", build_sea_events)
    render_track("harbor", build_harbor_events)
    render_track("isles", build_isles_events)
    render_track("storm", build_storm_events)
    render_track("endless", build_endless_events)
    render_track("orient", build_orient_events)


if __name__ == "__main__":
    main()
