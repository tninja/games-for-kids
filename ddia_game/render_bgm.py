#!/usr/bin/env python3
"""Render 6 original Uncharted Waters II/IV style orchestral BGM loops using
FluidSynth (libfluidsynth.so.3 + TimGM6mb.sf2) on Linux, with a self-contained
64-bit Acoustic Chamber DSP renderer (compiled via cc/clang) fallback on macOS
or environments without FluidSynth, plus ffmpeg MP3 encoding.

Outputs seamlessly looping stereo MP3 tracks in docs/ddia_game/audio/:
  - sea.mp3     : Trade Winds of Lisbon   (32 bars, 6/8, G major / E Dorian)
  - harbor.mp3  : Misty Harbor of Lisbon  (32 bars, 3/4, D major / B minor barcarolle)
  - isles.mp3   : Nordic Trade Isles      (32 bars, 4/4, F major / D minor gavotte)
  - storm.mp3   : Fury of the Strait      (32 bars, 4/4, D harmonic minor concerto)
  - endless.mp3 : Voyage to the New World (32 bars, 3/4, Eb major symphonic finale)
  - orient.mp3  : Port of the Eastern Sea (32 bars, 4/4, D major pentatonic)
"""

import array
import atexit
import ctypes
import math
import os
import shutil
import subprocess
import sys
import tempfile
import wave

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

# General MIDI program numbers (TimGM6mb.sf2 / Acoustic Chamber DSP)
GM = {
    "harpsi": 6,
    "celesta": 8,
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
    "english_horn": 69,
    "flute": 73,
    "recorder": 74,
    "pan_flute": 75,
    "koto": 107,
}


CHAMBER_DSP_C = r"""
#include <math.h>
#include <stdint.h>
#include <stdlib.h>
#include <string.h>

#ifndef M_PI
#define M_PI 3.14159265358979323846
#endif

static uint32_t xorshift32(uint32_t *state) {
    uint32_t x = *state;
    x ^= x << 13;
    x ^= x >> 17;
    x ^= x << 5;
    *state = x;
    return x;
}

static double rand_unit(uint32_t *state) {
    return ((double)(xorshift32(state) & 0x00FFFFFF) / 8388608.0) - 1.0;
}

typedef struct {
    double b0, b1, b2, a1, a2;
    double z1, z2;
} Biquad;

static void biquad_bp(Biquad *bq, double sr, double freq, double q) {
    double w0 = 2.0 * M_PI * freq / sr;
    double alpha = sin(w0) / (2.0 * q);
    double cosw = cos(w0);
    double a0 = 1.0 + alpha;
    bq->b0 = alpha / a0;
    bq->b1 = 0.0;
    bq->b2 = -alpha / a0;
    bq->a1 = (-2.0 * cosw) / a0;
    bq->a2 = (1.0 - alpha) / a0;
    bq->z1 = 0.0;
    bq->z2 = 0.0;
}

static inline double biquad_tick(Biquad *bq, double x) {
    double y = bq->b0 * x + bq->z1;
    bq->z1 = bq->b1 * x - bq->a1 * y + bq->z2;
    bq->z2 = bq->b2 * x - bq->a2 * y;
    return y;
}

static void add_stereo(
    float *dryL, float *dryR, float *revL, float *revR,
    int idx, double sig, double pan, double rev_send
) {
    double ang = (pan + 1.0) * (M_PI * 0.25);
    double gl = cos(ang);
    double gr = sin(ang);
    double l = sig * gl;
    double r = sig * gr;
    dryL[idx] += (float)l;
    dryR[idx] += (float)r;
    revL[idx] += (float)(l * rev_send);
    revR[idx] += (float)(r * rev_send);
}

/* Waveguide plucked string: Classical Nylon Guitar (24) & Concert Harp (46) */
static void render_plucked(
    int sr, int total_samples, int is_harp, int midi,
    double start_sec, double dur_sec, double gain, double pan, double rev_send,
    uint32_t seed, float *dryL, float *dryR, float *revL, float *revR
) {
    double f0 = 440.0 * pow(2.0, ((double)midi - 69.0) / 12.0);
    double g = is_harp ? 0.24 : 0.42;
    double delay_exact = (double)sr / f0 - g;
    if (delay_exact < 8.0 || delay_exact > 3600.0) return;

    int n_int = (int)floor(delay_exact);
    double frac = delay_exact - (double)n_int;
    if (frac < 0.2 && n_int > 4) {
        n_int -= 1;
        frac += 1.0;
    }

    enum { DL_SIZE = 4096, DL_MASK = 4095 };
    double dl[DL_SIZE];
    memset(dl, 0, sizeof(dl));

    int exc_len = n_int + 4;
    double exc[4096];
    double lp_fc = is_harp ? (1650.0 + 1350.0 * gain) : (920.0 + 1050.0 * gain);
    double lp_a = exp(-2.0 * M_PI * lp_fc / (double)sr);
    double lp_st = 0.0;
    for (int i = 0; i < exc_len; i++) {
        double wn = rand_unit(&seed);
        lp_st = (1.0 - lp_a) * wn + lp_a * lp_st;
        exc[i] = lp_st;
    }

    /* Pluck position comb filter (warm sul tasto classical tone) */
    double beta = is_harp ? 0.23 : 0.19;
    int p_off = (int)(beta * (double)n_int);
    if (p_off < 2) p_off = 2;
    double comb[4096];
    double mean = 0.0;
    for (int i = 0; i < exc_len; i++) {
        double v = exc[i] - (i >= p_off ? exc[i - p_off] : 0.0);
        comb[i] = v;
        mean += v;
    }
    mean /= (double)exc_len;
    double rms = 0.0;
    for (int i = 0; i < exc_len; i++) {
        comb[i] -= mean;
        rms += comb[i] * comb[i];
    }
    rms = sqrt(rms / (double)exc_len + 1e-12);
    double norm = (is_harp ? 0.28 : 0.36) / rms;
    for (int i = 0; i < exc_len; i++) {
        dl[i & DL_MASK] = comb[i] * norm;
    }

    double t60 = is_harp
        ? (3.3 - 0.014 * ((double)midi - 48.0))
        : (2.35 - 0.013 * ((double)midi - 48.0));
    if (t60 < 1.15) t60 = 1.15;
    if (t60 > 3.80) t60 = 3.80;
    double rho = pow(0.001, 1.0 / (t60 * f0));

    double tail_sec = is_harp ? 2.6 : 1.15;
    int s0 = (int)llround(start_sec * (double)sr);
    int n_dur = (int)llround(dur_sec * (double)sr);
    int n_tot = (int)llround((dur_sec + tail_sec) * (double)sr);
    if (s0 >= total_samples) return;
    if (s0 + n_tot > total_samples) n_tot = total_samples - s0;

    Biquad b1, b2, b3;
    if (is_harp) {
        biquad_bp(&b1, sr, 145.0, 2.8);
        biquad_bp(&b2, sr, 310.0, 3.2);
        biquad_bp(&b3, sr, 650.0, 2.2);
    } else {
        biquad_bp(&b1, sr, 104.0, 3.2);
        biquad_bp(&b2, sr, 214.0, 3.8);
        biquad_bp(&b3, sr, 430.0, 2.4);
    }

    double air_fc = is_harp ? 5000.0 : 3600.0;
    double air_a = exp(-2.0 * M_PI * air_fc / (double)sr);
    double air_st = 0.0;
    double prev_s = 0.0;
    int w = exc_len;
    double rel_tau = is_harp ? 0.92 : 0.32;
    int onset_n = (int)(0.0022 * sr);
    if (onset_n < 1) onset_n = 1;

    for (int i = 0; i < n_tot; i++) {
        /* 4-point Catmull-Rom fractional delay read */
        int k = n_int;
        double t = frac;
        if (t >= 1.0) { k += 1; t -= 1.0; }
        double y0 = dl[(w - (k - 1)) & DL_MASK];
        double y1 = dl[(w - k) & DL_MASK];
        double y2 = dl[(w - (k + 1)) & DL_MASK];
        double y3 = dl[(w - (k + 2)) & DL_MASK];
        double c0 = y1;
        double c1 = 0.5 * (y2 - y0);
        double c2 = y0 - 2.5 * y1 + 2.0 * y2 - 0.5 * y3;
        double c3 = 0.5 * (y3 - y0) + 1.5 * (y1 - y2);
        double s = ((c3 * t + c2) * t + c1) * t + c0;

        double filt = ((1.0 - g) * s + g * prev_s) * rho;
        prev_s = s;
        dl[w & DL_MASK] = filt;
        w = (w + 1) & DL_MASK;

        double body = is_harp
            ? (0.20 * biquad_tick(&b1, filt) + 0.16 * biquad_tick(&b2, filt) + 0.10 * biquad_tick(&b3, filt))
            : (0.28 * biquad_tick(&b1, filt) + 0.22 * biquad_tick(&b2, filt) + 0.14 * biquad_tick(&b3, filt));
        double out = 0.78 * filt + body;
        air_st = (1.0 - air_a) * out + air_a * air_st;

        double env = 1.0;
        if (i < onset_n) env = 0.5 * (1.0 - cos(M_PI * (double)i / (double)onset_n));
        if (i > n_dur) {
            double dt = (double)(i - n_dur) / (double)sr;
            env *= exp(-dt / rel_tau);
        }
        int idx = s0 + i;
        if (idx >= 0 && idx < total_samples) {
            add_stereo(dryL, dryR, revL, revR, idx, air_st * gain * env, pan, rev_send);
        }
    }
}

/* Expressive Breathy Concert Flute (73, 74, 75) */
static void render_flute(
    int sr, int total_samples, int midi,
    double start_sec, double dur_sec, double gain, double pan, double rev_send,
    uint32_t seed, float *dryL, float *dryR, float *revL, float *revR
) {
    double f0 = 440.0 * pow(2.0, ((double)midi - 69.0) / 12.0);
    double att = 0.056;
    double rel = 0.165;
    int s0 = (int)llround(start_sec * (double)sr);
    int n_tot = (int)llround((dur_sec + rel) * (double)sr);
    if (s0 >= total_samples) return;
    if (s0 + n_tot > total_samples) n_tot = total_samples - s0;

    Biquad breath_bp;
    double bp_f = f0 * 1.85;
    if (bp_f > 3200.0) bp_f = 3200.0;
    if (bp_f < 650.0) bp_f = 650.0;
    biquad_bp(&breath_bp, sr, bp_f, 2.6);

    double silk_a = exp(-2.0 * M_PI * 4200.0 / (double)sr);
    double silk_st = 0.0;
    double vib_rate = 4.80 + 0.35 * (0.5 + 0.5 * rand_unit(&seed));
    double ph = 0.0;

    for (int i = 0; i < n_tot; i++) {
        double t = (double)i / (double)sr;
        double env;
        if (t < att) {
            env = 0.5 * (1.0 - cos(M_PI * t / att));
        } else if (t < dur_sec) {
            double u = (t - att) / (dur_sec - att + 1e-6);
            env = 0.87 + 0.13 * sin(M_PI * u);
        } else {
            double u = (t - dur_sec) / rel;
            env = 0.87 * 0.5 * (1.0 + cos(M_PI * u));
        }

        double vib_env = 0.0;
        if (t > 0.15) {
            double vu = (t - 0.15) / 0.28;
            if (vu > 1.0) vu = 1.0;
            vib_env = 0.5 * (1.0 - cos(M_PI * vu));
        }
        double scoop_cents = -11.0 * exp(-t / 0.017);
        double vib_sin = sin(2.0 * M_PI * vib_rate * t);
        double pitch_cents = scoop_cents + 9.2 * vib_env * vib_sin;
        double f_inst = f0 * pow(2.0, pitch_cents / 1200.0);
        ph += 2.0 * M_PI * f_inst / (double)sr;
        if (ph > 2.0 * M_PI) ph -= 2.0 * M_PI;

        double b = gain * env;
        double tone = sin(ph)
            + (0.21 + 0.15 * b) * sin(2.0 * ph)
            + (0.052 + 0.048 * b) * sin(3.0 * ph)
            + (0.014 * b) * sin(4.0 * ph)
            + (0.004 * b) * sin(5.0 * ph);

        double air = biquad_tick(&breath_bp, rand_unit(&seed));
        double chiff = 0.11 * exp(-t / 0.030) + 0.020 * env;
        double vib_amp = 1.0 + 0.052 * vib_env * sin(2.0 * M_PI * vib_rate * t + 0.45);
        double sig = (tone * 0.30 * vib_amp + air * chiff * 0.18) * env * gain;
        silk_st = (1.0 - silk_a) * sig + silk_a * silk_st;

        int idx = s0 + i;
        if (idx >= 0 && idx < total_samples) {
            add_stereo(dryL, dryR, revL, revR, idx, silk_st, pan, rev_send);
        }
    }
}

/* Warm English Horn / Silky Baroque Oboe (68, 69) */
static void render_oboe(
    int sr, int total_samples, int midi,
    double start_sec, double dur_sec, double gain, double pan, double rev_send,
    uint32_t seed, float *dryL, float *dryR, float *revL, float *revR
) {
    double f0 = 440.0 * pow(2.0, ((double)midi - 69.0) / 12.0);
    double att = 0.068;
    double rel = 0.155;
    int s0 = (int)llround(start_sec * (double)sr);
    int n_tot = (int)llround((dur_sec + rel) * (double)sr);
    if (s0 >= total_samples) return;
    if (s0 + n_tot > total_samples) n_tot = total_samples - s0;

    Biquad f1, f2;
    biquad_bp(&f1, sr, 880.0, 2.6);
    biquad_bp(&f2, sr, 2050.0, 3.0);

    double lp_a = exp(-2.0 * M_PI * 2650.0 / (double)sr);
    double lp_st = 0.0;
    double vib_rate = 4.60 + 0.28 * (0.5 + 0.5 * rand_unit(&seed));
    double ph = 0.0;
    static const double hw[9] = {0.58, 1.00, 0.72, 0.44, 0.24, 0.12, 0.055, 0.022, 0.008};

    for (int i = 0; i < n_tot; i++) {
        double t = (double)i / (double)sr;
        double env;
        if (t < att) {
            env = 0.5 * (1.0 - cos(M_PI * t / att));
        } else if (t < dur_sec) {
            double u = (t - att) / (dur_sec - att + 1e-6);
            env = 0.88 + 0.12 * sin(M_PI * u);
        } else {
            double u = (t - dur_sec) / rel;
            env = 0.88 * 0.5 * (1.0 + cos(M_PI * u));
        }

        double vib_env = 0.0;
        if (t > 0.18) {
            double vu = (t - 0.18) / 0.30;
            if (vu > 1.0) vu = 1.0;
            vib_env = 0.5 * (1.0 - cos(M_PI * vu));
        }
        double vib_sin = sin(2.0 * M_PI * vib_rate * t);
        double f_inst = f0 * pow(2.0, (8.0 * vib_env * vib_sin) / 1200.0);
        ph += 2.0 * M_PI * f_inst / (double)sr;
        if (ph > 2.0 * M_PI) ph -= 2.0 * M_PI;

        double raw = 0.0;
        for (int k = 1; k <= 9; k++) {
            if (f_inst * (double)k < 0.44 * (double)sr) {
                raw += hw[k - 1] * sin(ph * (double)k);
            }
        }
        double shaped = 0.36 * raw + 0.58 * biquad_tick(&f1, raw) + 0.26 * biquad_tick(&f2, raw);
        lp_st = (1.0 - lp_a) * shaped + lp_a * lp_st;
        double sig = lp_st * 0.34 * env * gain * (1.0 + 0.04 * vib_env * vib_sin);

        int idx = s0 + i;
        if (idx >= 0 && idx < total_samples) {
            add_stereo(dryL, dryR, revL, revR, idx, sig, pan, rev_send);
        }
    }
}

/* Warm Solo Bowed Cello (42, 43) */
static void render_cello(
    int sr, int total_samples, int midi,
    double start_sec, double dur_sec, double gain, double pan, double rev_send,
    uint32_t seed, float *dryL, float *dryR, float *revL, float *revR
) {
    double f0 = 440.0 * pow(2.0, ((double)midi - 69.0) / 12.0);
    double att = 0.105;
    double rel = 0.24;
    int s0 = (int)llround(start_sec * (double)sr);
    int n_tot = (int)llround((dur_sec + rel) * (double)sr);
    if (s0 >= total_samples) return;
    if (s0 + n_tot > total_samples) n_tot = total_samples - s0;

    Biquad b1, b2, b3;
    biquad_bp(&b1, sr, 116.0, 2.4);
    biquad_bp(&b2, sr, 242.0, 2.8);
    biquad_bp(&b3, sr, 505.0, 2.2);

    double lp_a = exp(-2.0 * M_PI * 1300.0 / (double)sr);
    double lp_st = 0.0;
    double vib_rate = 4.35 + 0.25 * (0.5 + 0.5 * rand_unit(&seed));
    double ph1 = 0.0, ph2 = 1.7;
    double det1 = pow(2.0, -1.8 / 1200.0);
    double det2 = pow(2.0, +1.8 / 1200.0);

    for (int i = 0; i < n_tot; i++) {
        double t = (double)i / (double)sr;
        double env;
        if (t < att) {
            env = 0.5 * (1.0 - cos(M_PI * t / att));
        } else if (t < dur_sec) {
            double u = (t - att) / (dur_sec - att + 1e-6);
            env = 0.90 + 0.10 * sin(M_PI * u);
        } else {
            double u = (t - dur_sec) / rel;
            env = 0.90 * 0.5 * (1.0 + cos(M_PI * u));
        }

        double vib_env = 0.0;
        if (t > 0.28) {
            double vu = (t - 0.28) / 0.35;
            if (vu > 1.0) vu = 1.0;
            vib_env = 0.5 * (1.0 - cos(M_PI * vu));
        }
        double f_inst = f0 * pow(2.0, (4.5 * vib_env * sin(2.0 * M_PI * vib_rate * t)) / 1200.0);
        ph1 += 2.0 * M_PI * f_inst * det1 / (double)sr;
        ph2 += 2.0 * M_PI * f_inst * det2 / (double)sr;
        if (ph1 > 2.0 * M_PI) ph1 -= 2.0 * M_PI;
        if (ph2 > 2.0 * M_PI) ph2 -= 2.0 * M_PI;

        double raw = 0.0;
        for (int k = 1; k <= 10; k++) {
            double w = 1.0 / pow((double)k, 1.32);
            double sgn = (k & 1) ? 1.0 : -1.0;
            raw += sgn * w * (sin(ph1 * (double)k) + sin(ph2 * (double)k)) * 0.5;
        }
        double body = 0.52 * raw + 0.32 * biquad_tick(&b1, raw)
            + 0.24 * biquad_tick(&b2, raw) + 0.16 * biquad_tick(&b3, raw);
        lp_st = (1.0 - lp_a) * body + lp_a * lp_st;
        double sig = lp_st * 0.50 * env * gain;

        int idx = s0 + i;
        if (idx >= 0 && idx < total_samples) {
            add_stereo(dryL, dryR, revL, revR, idx, sig, pan, rev_send);
        }
    }
}

/* 5-Voice Lush Slow Chamber Strings Pad (48, 49) */
static void render_strings(
    int sr, int total_samples, int midi,
    double start_sec, double dur_sec, double gain, double pan, double rev_send,
    uint32_t seed, float *dryL, float *dryR, float *revL, float *revR
) {
    double f0 = 440.0 * pow(2.0, ((double)midi - 69.0) / 12.0);
    double att = 0.36;
    double rel = 0.55;
    int s0 = (int)llround(start_sec * (double)sr);
    int n_tot = (int)llround((dur_sec + rel) * (double)sr);
    if (s0 >= total_samples) return;
    if (s0 + n_tot > total_samples) n_tot = total_samples - s0;

    static const double det_c[5] = {-8.4, -3.8, 0.1, 4.0, 8.6};
    static const double lfo_r[5] = {0.27, 0.35, 0.43, 0.51, 0.31};
    static const double pan_o[5] = {-0.38, -0.19, 0.0, 0.19, 0.38};

    double ph[5], lp_st[5], hp_st[5];
    for (int v = 0; v < 5; v++) {
        ph[v] = (0.5 + 0.5 * rand_unit(&seed)) * 2.0 * M_PI;
        lp_st[v] = 0.0;
        hp_st[v] = 0.0;
    }
    double lp_a = exp(-2.0 * M_PI * 1680.0 / (double)sr);
    double hp_a = exp(-2.0 * M_PI * 135.0 / (double)sr);

    for (int i = 0; i < n_tot; i++) {
        double t = (double)i / (double)sr;
        double env;
        if (t < att) {
            env = 0.5 * (1.0 - cos(M_PI * t / att));
        } else if (t < dur_sec) {
            env = 1.0;
        } else {
            double u = (t - dur_sec) / rel;
            env = 0.5 * (1.0 + cos(M_PI * u));
        }

        int idx = s0 + i;
        if (idx < 0 || idx >= total_samples) continue;

        for (int v = 0; v < 5; v++) {
            double drift = 2.6 * sin(2.0 * M_PI * lfo_r[v] * t + (double)v * 1.1);
            double fv = f0 * pow(2.0, (det_c[v] + drift) / 1200.0);
            ph[v] += 2.0 * M_PI * fv / (double)sr;
            if (ph[v] > 2.0 * M_PI) ph[v] -= 2.0 * M_PI;

            double raw = 0.0;
            for (int k = 1; k <= 7; k++) {
                raw += sin(ph[v] * (double)k) / pow((double)k, 1.48);
            }
            hp_st[v] = (1.0 - hp_a) * raw + hp_a * hp_st[v];
            double hp = raw - hp_st[v];
            lp_st[v] = (1.0 - lp_a) * hp + lp_a * lp_st[v];

            double vp = pan + pan_o[v];
            if (vp < -0.95) vp = -0.95;
            if (vp > 0.95) vp = 0.95;
            add_stereo(dryL, dryR, revL, revR, idx, lp_st[v] * 0.095 * env * gain, vp, rev_send);
        }
    }
}

/* Whisper-Soft Distant Harbor Celesta / Harmonic Bell (8, 9) */
static void render_celesta(
    int sr, int total_samples, int midi,
    double start_sec, double dur_sec, double gain, double pan, double rev_send,
    float *dryL, float *dryR, float *revL, float *revR
) {
    double f0 = 440.0 * pow(2.0, ((double)midi - 69.0) / 12.0);
    double tot_sec = dur_sec + 1.8;
    int s0 = (int)llround(start_sec * (double)sr);
    int n_tot = (int)llround(tot_sec * (double)sr);
    if (s0 >= total_samples) return;
    if (s0 + n_tot > total_samples) n_tot = total_samples - s0;

    for (int i = 0; i < n_tot; i++) {
        double t = (double)i / (double)sr;
        double att = t < 0.007 ? 0.5 * (1.0 - cos(M_PI * t / 0.007)) : 1.0;
        double s = sin(2.0 * M_PI * f0 * t) * exp(-t / 0.95)
            + 0.16 * sin(2.0 * M_PI * 2.0 * f0 * t) * exp(-t / 0.28)
            + 0.042 * sin(2.0 * M_PI * 3.995 * f0 * t) * exp(-t / 0.10);
        int idx = s0 + i;
        if (idx >= 0 && idx < total_samples) {
            add_stereo(dryL, dryR, revL, revR, idx, s * 0.36 * att * gain, pan, rev_send);
        }
    }
}

/* Stereo Jezar Freeverb Concert Hall (8 damped combs + 4 allpasses per channel + pre-delay) */
typedef struct {
    double *buf;
    int size;
    int idx;
    double store;
} Comb;

typedef struct {
    double *buf;
    int size;
    int idx;
} AllPass;

static void apply_freeverb(
    int sr, int total_samples,
    const float *dryL, const float *dryR,
    const float *revL, const float *revR,
    float *outL, float *outR
) {
    static const int comb_len[8] = {1116, 1188, 1277, 1356, 1422, 1491, 1557, 1617};
    static const int ap_len[4] = {556, 441, 341, 225};
    double scale = (double)sr / 44100.0;

    Comb cL[8], cR[8];
    AllPass aL[4], aR[4];
    for (int k = 0; k < 8; k++) {
        cL[k].size = (int)llround(comb_len[k] * scale);
        cR[k].size = (int)llround((comb_len[k] + 23) * scale);
        cL[k].buf = (double *)calloc((size_t)cL[k].size, sizeof(double));
        cR[k].buf = (double *)calloc((size_t)cR[k].size, sizeof(double));
        cL[k].idx = cR[k].idx = 0;
        cL[k].store = cR[k].store = 0.0;
    }
    for (int k = 0; k < 4; k++) {
        aL[k].size = (int)llround(ap_len[k] * scale);
        aR[k].size = (int)llround((ap_len[k] + 23) * scale);
        aL[k].buf = (double *)calloc((size_t)aL[k].size, sizeof(double));
        aR[k].buf = (double *)calloc((size_t)aR[k].size, sizeof(double));
        aL[k].idx = aR[k].idx = 0;
    }

    int pdL_sz = (int)llround(0.022 * sr);
    int pdR_sz = (int)llround(0.027 * sr);
    double *pdL = (double *)calloc((size_t)pdL_sz, sizeof(double));
    double *pdR = (double *)calloc((size_t)pdR_sz, sizeof(double));
    int pdL_i = 0, pdR_i = 0;

    double feedback = 0.845;
    double damp1 = 0.42;
    double damp2 = 1.0 - damp1;
    double hp_a = exp(-2.0 * M_PI * 34.0 / (double)sr);
    double hpL = 0.0, hpR = 0.0;

    for (int i = 0; i < total_samples; i++) {
        double inL = pdL[pdL_i];
        double inR = pdR[pdR_i];
        /* Gentle cross-feed into stereo hall for misty spaciousness */
        pdL[pdL_i] = 0.72 * (double)revL[i] + 0.28 * (double)revR[i];
        pdR[pdR_i] = 0.72 * (double)revR[i] + 0.28 * (double)revL[i];
        if (++pdL_i >= pdL_sz) pdL_i = 0;
        if (++pdR_i >= pdR_sz) pdR_i = 0;

        double wL = 0.0, wR = 0.0;
        for (int k = 0; k < 8; k++) {
            double oL = cL[k].buf[cL[k].idx];
            cL[k].store = oL * damp2 + cL[k].store * damp1;
            cL[k].buf[cL[k].idx] = inL * 0.14 + cL[k].store * feedback;
            if (++cL[k].idx >= cL[k].size) cL[k].idx = 0;
            wL += oL;

            double oR = cR[k].buf[cR[k].idx];
            cR[k].store = oR * damp2 + cR[k].store * damp1;
            cR[k].buf[cR[k].idx] = inR * 0.14 + cR[k].store * feedback;
            if (++cR[k].idx >= cR[k].size) cR[k].idx = 0;
            wR += oR;
        }
        for (int k = 0; k < 4; k++) {
            double bL = aL[k].buf[aL[k].idx];
            double oL = -wL + bL;
            aL[k].buf[aL[k].idx] = wL + bL * 0.5;
            if (++aL[k].idx >= aL[k].size) aL[k].idx = 0;
            wL = oL;

            double bR = aR[k].buf[aR[k].idx];
            double oR = -wR + bR;
            aR[k].buf[aR[k].idx] = wR + bR * 0.5;
            if (++aR[k].idx >= aR[k].size) aR[k].idx = 0;
            wR = oR;
        }

        double mL = (double)dryL[i] + 0.52 * wL;
        double mR = (double)dryR[i] + 0.52 * wR;
        hpL = (1.0 - hp_a) * mL + hp_a * hpL;
        hpR = (1.0 - hp_a) * mR + hp_a * hpR;
        outL[i] = (float)(mL - hpL);
        outR[i] = (float)(mR - hpR);
    }

    for (int k = 0; k < 8; k++) { free(cL[k].buf); free(cR[k].buf); }
    for (int k = 0; k < 4; k++) { free(aL[k].buf); free(aR[k].buf); }
    free(pdL);
    free(pdR);
}

void render_chamber(
    int sr,
    int total_samples,
    int num_notes,
    const int *ch_prog,
    const float *ch_vol,
    const float *ch_pan,
    const float *ch_rev,
    const int *note_ch,
    const int *note_midi,
    const float *note_start,
    const float *note_dur,
    const float *note_vel,
    float *out_left,
    float *out_right
) {
    float *dryL = (float *)calloc((size_t)total_samples, sizeof(float));
    float *dryR = (float *)calloc((size_t)total_samples, sizeof(float));
    float *revL = (float *)calloc((size_t)total_samples, sizeof(float));
    float *revR = (float *)calloc((size_t)total_samples, sizeof(float));

    for (int n = 0; n < num_notes; n++) {
        int ch = note_ch[n];
        if (ch < 0 || ch >= 16 || ch == 9) continue;
        int prog = ch_prog[ch];
        double gain = (double)ch_vol[ch] * (double)note_vel[n];
        double pan = (double)ch_pan[ch];
        double rev = (double)ch_rev[ch];
        int midi = note_midi[n];
        double t0 = (double)note_start[n];
        double dur = (double)note_dur[n];
        uint32_t seed = (uint32_t)(n * 2654435761u + midi * 97u + 12345u);
        if (seed == 0) seed = 1;

        if (prog == 24 || prog == 25 || prog == 6 || prog == 107) {
            render_plucked(sr, total_samples, 0, midi, t0, dur, gain, pan, rev, seed, dryL, dryR, revL, revR);
        } else if (prog == 46) {
            render_plucked(sr, total_samples, 1, midi, t0, dur, gain, pan, rev, seed, dryL, dryR, revL, revR);
        } else if (prog == 73 || prog == 74 || prog == 75) {
            render_flute(sr, total_samples, midi, t0, dur, gain, pan, rev, seed, dryL, dryR, revL, revR);
        } else if (prog == 68 || prog == 69) {
            render_oboe(sr, total_samples, midi, t0, dur, gain, pan, rev, seed, dryL, dryR, revL, revR);
        } else if (prog == 42 || prog == 43) {
            render_cello(sr, total_samples, midi, t0, dur, gain, pan, rev, seed, dryL, dryR, revL, revR);
        } else if (prog == 48 || prog == 49) {
            render_strings(sr, total_samples, midi, t0, dur, gain, pan, rev, seed, dryL, dryR, revL, revR);
        } else if (prog == 8 || prog == 9) {
            render_celesta(sr, total_samples, midi, t0, dur, gain, pan, rev, dryL, dryR, revL, revR);
        }
    }

    apply_freeverb(sr, total_samples, dryL, dryR, revL, revR, out_left, out_right);
    free(dryL);
    free(dryR);
    free(revL);
    free(revR);
}
"""


class AcousticChamberRenderer:
    """Self-contained 64-bit physical-modeling chamber renderer (macOS/cross-platform fallback)."""

    _lib = None
    _so_path = None

    @classmethod
    def _load_lib(cls):
        if cls._lib is not None:
            return cls._lib
        cc = shutil.which("clang") or shutil.which("cc") or shutil.which("gcc")
        if not cc:
            raise RuntimeError("No C compiler (clang/cc/gcc) found for AcousticChamberRenderer")
        tmp_dir = tempfile.mkdtemp(prefix="ddia_chamber_dsp_")
        _ = atexit.register(shutil.rmtree, tmp_dir, True)
        c_path = os.path.join(tmp_dir, "chamber.c")
        so_path = os.path.join(tmp_dir, "libchamber.so")
        try:
            with open(c_path, "w", encoding="utf-8") as cf:
                _ = cf.write(CHAMBER_DSP_C)
            _ = subprocess.run([cc, "-O3", "-shared", "-fPIC", c_path, "-lm", "-o", so_path], check=True)
        except (OSError, subprocess.CalledProcessError) as exc:
            raise RuntimeError(f"Failed to compile AcousticChamberRenderer DSP: {exc}") from exc
        lib = ctypes.CDLL(so_path)
        lib.render_chamber.argtypes = [
            ctypes.c_int,
            ctypes.c_int,
            ctypes.c_int,
            ctypes.POINTER(ctypes.c_int),
            ctypes.POINTER(ctypes.c_float),
            ctypes.POINTER(ctypes.c_float),
            ctypes.POINTER(ctypes.c_float),
            ctypes.POINTER(ctypes.c_int),
            ctypes.POINTER(ctypes.c_int),
            ctypes.POINTER(ctypes.c_float),
            ctypes.POINTER(ctypes.c_float),
            ctypes.POINTER(ctypes.c_float),
            ctypes.POINTER(ctypes.c_float),
            ctypes.POINTER(ctypes.c_float),
        ]
        cls._lib = lib
        cls._so_path = so_path
        return lib

    def __init__(self, sr: int = SAMPLE_RATE):
        self.sr = sr
        self.lib = self._load_lib()
        self.ch_prog = [0] * 16
        self.ch_vol = [0.8] * 16
        self.ch_pan = [0.0] * 16
        self.ch_rev = [0.4] * 16

    def setup_channel(self, ch: int, program: int, vol: int = 100, pan: int = 64, reverb: int = 55, chorus: int = 20, bank: int = 0):
        _ = (chorus, bank)
        if 0 <= ch < 16:
            self.ch_prog[ch] = program
            self.ch_vol[ch] = max(0.0, min(1.0, vol / 127.0))
            self.ch_pan[ch] = max(-1.0, min(1.0, (pan - 64.0) / 63.0))
            self.ch_rev[ch] = max(0.0, min(1.0, reverb / 127.0))

    def render_events(self, events: list[tuple[float, str, int, int, int]], total_sec: float) -> tuple[array.array[float], array.array[float]]:
        events_sorted = sorted(events, key=lambda e: (e[0], 0 if e[1] == "off" else 1))
        active: dict[tuple[int, int], list[tuple[float, int]]] = {}
        notes: list[tuple[int, int, float, float, float]] = []
        for t, kind, ch, note, vel in events_sorted:
            key = (ch, note)
            if kind == "on":
                active.setdefault(key, []).append((t, vel))
            elif kind == "off" and active.get(key):
                t0, v0 = active[key].pop(0)
                notes.append((ch, note, t0, max(0.03, t - t0), max(0.01, min(1.0, v0 / 127.0))))

        total_samples = int(round(total_sec * self.sr))
        n = len(notes)
        c_prog = (ctypes.c_int * 16)(*self.ch_prog)
        c_vol = (ctypes.c_float * 16)(*self.ch_vol)
        c_pan = (ctypes.c_float * 16)(*self.ch_pan)
        c_rev = (ctypes.c_float * 16)(*self.ch_rev)
        c_nch = (ctypes.c_int * n)(*(x[0] for x in notes))
        c_nmidi = (ctypes.c_int * n)(*(x[1] for x in notes))
        c_nstart = (ctypes.c_float * n)(*(x[2] for x in notes))
        c_ndur = (ctypes.c_float * n)(*(x[3] for x in notes))
        c_nvel = (ctypes.c_float * n)(*(x[4] for x in notes))

        left = array.array("f", [0.0]) * total_samples
        right = array.array("f", [0.0]) * total_samples
        l_ptr = ctypes.cast(left.buffer_info()[0], ctypes.POINTER(ctypes.c_float))
        r_ptr = ctypes.cast(right.buffer_info()[0], ctypes.POINTER(ctypes.c_float))

        self.lib.render_chamber(
            self.sr, total_samples, n,
            c_prog, c_vol, c_pan, c_rev,
            c_nch, c_nmidi, c_nstart, c_ndur, c_nvel,
            l_ptr, r_ptr,
        )
        return left, right

    def close(self):
        pass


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

    def render_events(self, events: list[tuple[float, str, int, int, int]], total_sec: float) -> tuple[array.array[float], array.array[float]]:
        """Render sorted (time_sec, kind, ch, note, vel) events into stereo float arrays (left, right)."""
        events_sorted = sorted(events, key=lambda e: (e[0], 0 if e[1] == "off" else 1))
        total_samples = int(round(total_sec * self.sr))
        left = array.array("f", [0.0]) * total_samples
        right = array.array("f", [0.0]) * total_samples
        l_base = left.buffer_info()[0]
        r_base = right.buffer_info()[0]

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
            l_ptr = ctypes.c_void_p(l_base + cur_sample * 4)
            r_ptr = ctypes.c_void_p(r_base + cur_sample * 4)
            self.lib.fluid_synth_write_float(self.synth, chunk, l_ptr, 0, 1, r_ptr, 0, 1)
            cur_sample += chunk

        return left, right

    def close(self):
        self.lib.delete_fluid_synth(self.synth)
        self.lib.delete_fluid_settings(self.settings)


def add_note(events: list[tuple[float, str, int, int, int]], ch: int, note: int, start: float, dur: float, vel: int, humanize_idx: int = 0):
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
# 2. HARBOR TRACK: "Misty Harbor of Lisbon" (32 bars, 3/4, D Major / B Minor)
# Calm, nostalgic Atlantic morning-mist port barcarolle (~76 BPM quarter-note):
# Breathy Concert Flute + Warm English Horn/Oboe + Classical Nylon Guitar +
# Concert Harp + Singing Cello + Drifting Slow Strings (no accordion/shakers!)
# ============================================================================
def build_harbor_events():
    step = 0.395  # Unhurried 3/4 morning-mist harbor sway (~76 BPM quarter, 6 steps/bar = 75.84s loop)
    bars = []

    # Section A (Bars 1-8): Morning Mist over the Tagus — stepwise descending cello line
    # (D3 -> C#3 -> B2 -> A2 -> G2 -> F#2 -> E2 -> A2) with warm breathing rests!
    sec_a = [
        # (guitar_arp, cello_bass, flute_lead, oboe_counter, strings_pad, harp_roll, graces)
        (["D3","A3","Fs4","A4","Fs4","D4"], [("D3",6)],
         [(0,"Fs5",3),(3,"E5",1),(4,"D5",2)],
         [(0,"D5",3),(3,"A4",3)], ["D3","Fs3","A3"], ["D4","Fs4","A4"], {0:"E5"}),
        (["Cs3","A3","E4","A4","E4","A3"], [("Cs3",6)],
         [(0,"E5",4),(4,"Cs5",2)],
         [(0,"Cs5",4),(4,"A4",2)], ["Cs3","E3","A3"], ["E4","A4"], {}),
        (["B2","Fs3","B3","D4","A4","D4"], [("B2",6)],
         [(0,"D5",3),(3,"E5",1),(4,"Fs5",2)],
         [(0,"B4",3),(3,"Cs5",1),(4,"D5",2)], ["B2","D3","Fs3"], ["D4","Fs4","B4"], {}),
        (["A2","Fs3","A3","Cs4","Fs4","Cs4"], [("A2",6)],
         [(0,"Cs5",4)],
         [(0,"A4",3),(4,"Fs4",2)], ["A2","Cs3","Fs3"], ["Cs4","Fs4","A4"], {}),
        (["G2","D3","G3","B3","Fs4","B3"], [("G2",6)],
         [(0,"B4",2),(2,"D5",1),(3,"G5",3)],
         [(0,"G4",2),(2,"B4",1),(3,"D5",3)], ["G2","B2","D3"], ["B3","D4","G4"], {}),
        (["Fs2","D3","A3","D4","Fs4","D4"], [("Fs2",6)],
         [(0,"Fs5",3),(3,"E5",1),(4,"D5",2)],
         [(0,"D5",3),(3,"Cs5",1),(4,"A4",2)], ["Fs3","A3","D4"], ["A3","D4","Fs4"], {}),
        (["E2","B2","E3","G3","D4","G3"], [("E2",6)],
         [(0,"E5",3),(3,"D5",1),(4,"B4",2)],
         [(0,"B4",3),(3,"A4",1),(4,"G4",2)], ["E3","G3","B3"], ["G3","B3","E4"], {}),
        (["A2","E3","A3","D4","Cs4","E4"], [("A2",6)],
         [(0,"D5",2),(2,"Cs5",2)],
         [(0,"A4",2),(2,"G4",2)], ["A2","E3","G3"], ["E4","A4"], {}),
    ]

    # Section B (Bars 9-16): Quiet Quayside Reflections (Flute & Oboe gentle call-and-response)
    sec_b = [
        (["G2","D3","B3","D4","Fs4","D4"], [("G2",6)],
         [(0,"G5",2),(2,"Fs5",1),(3,"D5",3)],
         [(3,"B4",3)], ["G3","B3","D4"], ["B3","D4","G4"], {0:"Fs5"}),
        (["G2","E3","A3","Cs4","E4","Cs4"], [("G2",6)],
         [(0,"E5",3),(3,"Fs5",1),(4,"E5",2)],
         [(0,"Cs5",4)], ["G3","A3","Cs4"], ["Cs4","E4","A4"], {}),
        (["Fs2","Cs3","A3","Cs4","E4","Cs4"], [("Fs2",6)],
         [(0,"A5",3),(3,"Fs5",1),(4,"E5",2)],
         [(0,"Cs5",3),(3,"A4",3)], ["Fs3","A3","Cs4"], ["Cs4","Fs4","A4"], {}),
        (["B2","Fs3","B3","D4","Fs4","D4"], [("B2",6)],
         [(0,"D5",4)],
         [(0,"B4",2),(3,"Fs4",1),(4,"B4",2)], ["B2","D3","Fs3"], ["D4","Fs4","B4"], {}),
        (["E2","B2","G3","B3","D4","B3"], [("E2",6)],
         [(0,"G5",3),(3,"Fs5",1),(4,"E5",2)],
         [(0,"B4",3),(3,"D5",3)], ["E3","G3","B3"], ["G3","B3","E4"], {}),
        (["A2","E3","G3","Cs4","E4","Cs4"], [("A2",6)],
         [(0,"E5",2),(2,"D5",1),(3,"Cs5",3)],
         [(0,"Cs5",2),(2,"B4",1),(3,"G4",3)], ["A2","Cs3","G3"], ["Cs4","E4","G4"], {}),
        (["D3","A3","D4","Fs4","A4","Fs4"], [("D2",6)],
         [(0,"D5",4)],
         [(0,"Fs4",3),(3,"A4",3)], ["D3","Fs3","A3"], ["D4","Fs4","A4"], {}),
        (["A2","E3","A3","D4","Cs4","E4"], [("A2",6)],
         [(3,"D5",1),(4,"E5",2)],
         [(0,"A4",3),(3,"G4",3)], ["A2","E3","G3"], ["E4","A4"], {}),
    ]

    # Section C (Bars 25-32): Anchored Sails at Dawn — serene bittersweet bridge & seamless return
    sec_c = [
        (["B2","Fs3","B3","D4","Fs4","D4"], [("B2",6)],
         [(0,"Fs5",3),(3,"D5",1),(4,"B4",2)],
         [(0,"D5",3),(3,"B4",3)], ["B2","D3","Fs3"], ["D4","Fs4","B4"], {}),
        (["Fs2","Cs3","A3","Cs4","E4","Cs4"], [("Fs2",6)],
         [(0,"Cs5",3),(3,"E5",1),(4,"Fs5",2)],
         [(0,"A4",3),(3,"Cs5",3)], ["Fs3","A3","Cs4"], ["Cs4","Fs4","A4"], {}),
        (["G2","D3","B3","D4","Fs4","D4"], [("G2",6)],
         [(0,"G5",3),(3,"Fs5",1),(4,"D5",2)],
         [(0,"B4",3),(3,"D5",3)], ["G3","B3","D4"], ["B3","D4","G4"], {}),
        (["Fs2","D3","A3","D4","Fs4","D4"], [("Fs2",6)],
         [(0,"A5",4)],
         [(0,"D5",3),(3,"Fs4",3)], ["Fs3","A3","D4"], ["A3","D4","Fs4"], {}),
        (["E2","B2","G3","B3","D4","B3"], [("E2",6)],
         [(0,"G5",2),(2,"Fs5",1),(3,"E5",2),(5,"D5",1)],
         [(0,"B4",3),(3,"G4",3)], ["E3","G3","B3"], ["G3","B3","E4"], {}),
        (["D3","Fs3","B3","D4","Fs4","B3"], [("D2",6)],
         [(0,"D5",3),(3,"B4",1),(4,"A4",2)],
         [(0,"Fs4",4)], ["D3","Fs3","B3"], ["D4","Fs4","B4"], {}),
        (["G2","D3","B3","D4","Fs4","D4"], [("G2",6)],
         [(0,"B4",3),(3,"D5",3)],
         [(0,"G4",4)], ["G3","B3","D4"], ["B3","D4","G4"], {}),
        (["A2","E3","A3","D4","Cs4","E4"], [("A2",6)],
         [(0,"E5",3)],
         [(0,"A4",3)], ["A2","E3","G3"], ["E4","A4"], {}),
    ]

    # (bar_tuple, has_counter, has_strings, has_harp_full, dyn)
    for b in sec_a:
        bars.append((b, False, False, False, 0.88))
    for b in sec_b:
        bars.append((b, True, True, False, 0.94))
    for b in sec_a:
        bars.append((b, True, True, True, 1.02))
    for b in sec_c:
        bars.append((b, True, True, True, 0.92))

    channels = [
        (0, GM["flute"], 76, 56, 70, 18),          # Expressive Breathy Concert Flute Lead
        (1, GM["english_horn"], 82, 82, 68, 16),   # Silky English Horn / Oboe Dialogue
        (2, GM["nylon_guitar"], 108, 36, 48, 10),  # Warm Classical Nylon Guitar / Lute
        (3, GM["harp"], 92, 92, 68, 14),           # Shimmering Concert Harp Swells
        (4, GM["cello"], 98, 68, 46, 10),          # Deep Singing Bowed Cello Bass
        (5, GM["slow_strings"], 68, 64, 80, 22),   # Drifting Morning-Mist Chamber Strings
        (6, GM["celesta"], 72, 76, 86, 16),        # Whisper-Soft Distant Harbor Mist Chime
    ]

    chime_map = {0: ("A5", 0.0), 8: ("D6", 0.0), 16: ("A5", 0.0), 24: ("Fs5", 0.0), 31: ("E5", 3 * step)}
    events: list[tuple[float, str, int, int, int]] = []
    loop_sec = len(bars) * 6 * step
    for rep in range(2):
        offset = rep * loop_sec
        for b_idx, (bar, has_counter, has_strings, has_harp_full, dyn) in enumerate(bars):
            arp, bass_list, lead_list, counter_list, pad, harp_roll, graces = bar
            t_bar = offset + b_idx * 6 * step

            # Warm Classical Nylon Guitar 3/4 rolling arpeggio (strings ring naturally)
            for i, note_name in enumerate(arp):
                t = t_bar + i * step
                add_note(events, 2, N[note_name], t, step * 2.4, meter_vel(int(84 * dyn), i, 6), b_idx * 6 + i)

            # Concert Harp rolled downbeat harmonic chords (soft in A/B, fuller in A'/C)
            if has_harp_full or b_idx % 2 == 0:
                h_vel = int((74 if has_harp_full else 56) * dyn)
                for r_idx, hname in enumerate(harp_roll):
                    add_note(events, 3, N[hname], t_bar + r_idx * 0.028, step * 3.8, h_vel, b_idx * 4 + r_idx)
                if has_harp_full:
                    top_n = N[harp_roll[-1]]
                    add_note(events, 3, top_n + 12 if top_n < 72 else top_n,
                             t_bar + 3 * step, step * 2.8, int(56 * dyn), b_idx * 4 + 3)

            # Singing Bowed Cello bassline
            for idx_b, (bn, bdur) in enumerate(bass_list):
                t = t_bar + idx_b * 3 * step
                add_note(events, 4, N[bn], t, bdur * step * 0.96, int(84 * dyn), b_idx * 2 + idx_b)

            # Drifting Morning-Mist Slow Strings pad
            if has_strings:
                pvel = int((56 if has_harp_full else 42) * dyn)
                for pnote in pad:
                    add_note(events, 5, N[pnote], t_bar, 6 * step * 0.98, pvel)

            # Breathy Concert Flute lead melody (with generous breathing rests!)
            for s_idx, lname, ldur in lead_list:
                t = t_bar + s_idx * step
                if s_idx in graces:
                    add_note(events, 0, N[graces[s_idx]], max(0.0, t - 0.075), 0.07, int(60 * dyn))
                add_note(events, 0, N[lname], t, ldur * step * 0.93, meter_vel(int(84 * dyn), s_idx, 6), b_idx + s_idx)

            # Tender English Horn / Oboe counter-melody
            if has_counter:
                for s_idx, cname, cdur in counter_list:
                    t = t_bar + s_idx * step
                    add_note(events, 1, N[cname], t, cdur * step * 0.92, meter_vel(int(76 * dyn), s_idx, 6), b_idx + s_idx + 11)

            # Whisper-soft distant harbor mist celesta chime at serene 8-bar phrase openings
            if b_idx in chime_map:
                chime_note, chime_dt = chime_map[b_idx]
                add_note(events, 6, N[chime_note], t_bar + chime_dt, step * 2.5, int(52 * dyn))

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


def _make_renderer():
    if os.path.exists(SF2_PATH):
        try:
            return FluidRenderer(SF2_PATH, SAMPLE_RATE), "FluidSynth"
        except OSError:
            pass
    return AcousticChamberRenderer(SAMPLE_RATE), "AcousticChamberDSP"


def render_track(name: str, builder):
    channels, events, loop_sec = builder()
    renderer, engine_name = _make_renderer()
    try:
        for ch, prog, vol, pan, rev, cho in channels:
            renderer.setup_channel(ch, prog, vol, pan, rev, cho)
        # Setup percussion channel 9 (bank 128 in GM SoundFont)
        renderer.setup_channel(9, 0, 88, 64, 48, 8, bank=128)
        # Render 2 loops continuously and slice strictly Loop 2 so reverb tail wraps seamlessly!
        left_2x, right_2x = renderer.render_events(events, loop_sec * 2.0 + 0.25)
    finally:
        renderer.close()

    n_loop = int(round(loop_sec * SAMPLE_RATE))
    loop_l = left_2x[n_loop : n_loop * 2]
    loop_r = right_2x[n_loop : n_loop * 2]

    # Smooth 16ms equal-power loop-boundary crossfade to guarantee zero click on repeat
    xf = int(0.016 * SAMPLE_RATE)
    if len(left_2x) >= n_loop * 2 + xf:
        for i in range(xf):
            u = i / float(xf)
            f_in = math.sin(u * math.pi * 0.5)
            f_out = math.cos(u * math.pi * 0.5)
            loop_l[i] = loop_l[i] * f_in + left_2x[n_loop * 2 + i] * f_out
            loop_r[i] = loop_r[i] * f_in + right_2x[n_loop * 2 + i] * f_out

    # Peak-normalize to -2.0 dBFS for warm, consistent loudness across all 6 tracks
    peak = max(max(abs(x) for x in loop_l), max(abs(x) for x in loop_r), 1e-6)
    scale = (10.0 ** (-2.0 / 20.0)) / peak
    pcm = array.array("h", [0]) * (n_loop * 2)
    for i in range(n_loop):
        vl = int(round(max(-1.0, min(1.0, loop_l[i] * scale)) * 32767.0))
        vr = int(round(max(-1.0, min(1.0, loop_r[i] * scale)) * 32767.0))
        pcm[2 * i] = vl
        pcm[2 * i + 1] = vr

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
        _ = subprocess.run(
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
    print(f"Rendered {name}.mp3 ({engine_name}): {loop_sec:.2f}s seamless loop, {size_kb:.1f} KB (peak={peak:.3f})")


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
    builders = {
        "sea": build_sea_events,
        "harbor": build_harbor_events,
        "isles": build_isles_events,
        "storm": build_storm_events,
        "endless": build_endless_events,
        "orient": build_orient_events,
    }
    targets = sys.argv[1:] if len(sys.argv) > 1 else list(builders.keys())
    for name in targets:
        if name not in builders:
            raise SystemExit(f"Unknown track '{name}'. Available: {', '.join(builders)}")
        render_track(name, builders[name])


if __name__ == "__main__":
    main()
