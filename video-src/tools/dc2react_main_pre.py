# Preparation of Main.dc.html before conversion (run by tools/dc2react.py).
# 1. The frame class follows the device (iPhone, iPad, desktop). Recent canvases already
#    write class="{{ sceneCls }}"; older ones had a fixed class="lt-phonedev".
if 'class="{{ sceneCls }}" data-fs=' not in s:
    assert s.count('<div class="lt-phonedev" data-fs=')==1
    s = s.replace('<div class="lt-phonedev" data-fs=', '<div class="{{ sceneCls }}" data-fs=', 1)
    assert s.count("      menu, protoMenu, fw, fh, yes: true,")==1
    s = s.replace("      menu, protoMenu, fw, fh, yes: true,", "      menu, protoMenu, fw, fh, yes: true, sceneCls: isDesk ? 'lt-wide lt-desk' : isTab ? 'lt-wide lt-tab' : 'lt-phonedev',", 1)
# 2. The « Home et vidéo » link of the demo menu stays on the current device.
import re as _re
_n = len(_re.findall(r'<a href="Main\.dc\.html" onClick="\{\{ pm\.go \}\}"', s)); assert _n == 1, _n
s = s.replace('<a href="Main.dc.html" onClick="{{ pm.go }}"', '<a href="{{ selfBoard }}" onClick="{{ pm.go }}"', 1)
assert s.count("sceneCls: isDesk ?") >= 1
s = s.replace("sceneCls: isDesk ?", "selfBoard: isDesk ? 'Desktop.dc.html' : isTab ? 'Tablet.dc.html' : 'Main.dc.html', sceneCls: isDesk ?", 1)
