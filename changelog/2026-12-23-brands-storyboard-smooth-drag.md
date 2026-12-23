---
title: Brands Storyboard - smoother scene drag
tags: [feature]
---

- Scene drag no longer runs change detection on every pointer move: the tilt moved into a shared `appDragTilt` directive that works outside Angular, once per frame, on the lifted row only.
- The lifted row no longer trails behind the pointer: the page's slide transition for the other rows was also catching it.
- Same look as before; 4 new tests, 344 pass (task page section 40).
