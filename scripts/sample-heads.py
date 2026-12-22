"""Rebuild z/head-data.js with OpenSim 4.6 from the repository root.
Pass the paths to Arm26/arm26.osim and Gait2392_Simbody/gait2392_thelen2003muscle.osim
from https://github.com/opensim-org/opensim-models/tree/master/Models in that order.
Each row holds musculotendon length (mm), signed active moment (Nm) and,
for the thigh, the signed hip moment (Nm). Adductor rows contain length
and hip flexion moment at each flexion and abduction. The second axis changes fastest.
"""

import json
import math
import sys
import opensim as o

models = dict(arm26=sys.argv[1], gait=sys.argv[2])
o.Logger.setLevelString("error")
tables = {}
for name, file, axes, group, coords in [
    (
        "arm",
        "arm26",
        [("r_shoulder_elev", 0, 180, 15, 1), ("r_elbow_flex", 0, 130, 10, 1)],
        "BIClong BICshort TRIlong TRIlat TRImed",
        ["r_elbow_flex"],
    ),
    (
        "thigh",
        "gait",
        [("hip_flexion_r", 0, 120, 15, 1), ("knee_angle_r", 0, 120, 10, -1)],
        "rect_fem_r vas_lat_r vas_med_r vas_int_r semimem_r semiten_r bifemlh_r bifemsh_r",
        ["knee_angle_r", "hip_flexion_r"],
    ),
    (
        "adductors",
        "gait",
        [("hip_flexion_r", 0, 120, 10, 1), ("hip_adduction_r", 0, 30, 5, -1)],
        "add_mag1_r add_mag2_r add_mag3_r add_long_r add_brev_r",
        ["hip_flexion_r"],
    ),
    (
        "calf",
        "gait",
        [("knee_angle_r", 0, 120, 15, -1), ("ankle_angle_r", -45, 35, 5, -1)],
        "med_gas_r lat_gas_r soleus_r",
        ["ankle_angle_r"],
    ),
]:
    m = o.Model(models[file])
    s = m.initSystem()
    for a in m.getMuscles():
        a.setActivation(s, 0.5)
    C = m.getCoordinateSet()
    series = {key: [] for key in group.split()}

    def axis(i):
        _, lo, hi, step, _ = axes[i]
        return range(lo, hi + 1, step)

    for x in axis(0):
        for y in axis(1):
            for val, (key, _, _, _, sign) in zip([x, y], axes):
                C.get(key).setValue(s, math.radians(val) * sign)
            m.equilibrateMuscles(s)
            m.realizeDynamics(s)
            for key, rows in series.items():
                a = m.getMuscles().get(key)
                force = a.getActiveFiberForceAlongTendon(s)
                moments = [
                    round(force * a.computeMomentArm(s, C.get(c)), 2) for c in coords
                ]
                rows.append([round(a.getLength(s) * 1000, 1), *moments])

    tables[name] = dict(x=list(axis(0)), y=list(axis(1)), muscles=series)
with open("z/head-data.js", "w") as f:
    f.write(
        "// OpenSim 4.6, Arm26 and Gait2392 Thelen. See scripts/sample-heads.py.\nconst headData = "
    )
    # Keep each line of the generated table readable as a single sample.
    text = json.dumps(tables, allow_nan=False)
    f.write(text.replace("], [", "],\n    [").replace(']], "', ']],\n  "'))
    f.write(";\n")
