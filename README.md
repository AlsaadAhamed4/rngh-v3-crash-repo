# RNGH v3 Crash Repro

Minimal reproduction for a Yoga layout assertion crash in `react-native-gesture-handler@3.0.0` on Fabric (New Architecture).

## Crash

```
RNGestureHandlerDetectorShadowNode::layout(layoutContext)
→ YogaLayoutableShadowNode::layout(layoutContext)
→ react_native_assert failed:
    YGNodeGetOwner(childYogaNode) == &yogaNode_
    file YogaLayoutableShadowNode.cpp, line 709
```

**Signal:** SIGABRT  
**Platforms:** iOS and Android  
**Not reproduced on:** `react-native-gesture-handler@2.31.2`

## Versions

| Package                      | Version                       |
| ---------------------------- | ----------------------------- |
| react-native                 | 0.85.3                        |
| react-native-gesture-handler | **3.0.0**                     |
| @gorhom/bottom-sheet         | 5.2.14                        |
| react-native-reanimated      | 4.4.0                         |
| react-native-worklets        | 0.9.1                         |
| Architecture                 | **New Architecture (Fabric)** |

## Steps to Reproduce

1. Run the app on an **iOS physical device** (Xcode, Debug build)
2. Tap **"Go to Recording Flow"**
3. Reproduce via **either** method:

**Method A:** Tap "Start Recording" → "Stop" repeatedly. Crash occurs around the 12th record being added.

**Method B:** Tap "Rapid Add 5 Rows" → "Hide Sheet" → "Rapid Add 5 Rows".

## Actual Behavior

iOS SIGABRT crash with the assertion failure above. The crash occurs inside `RNGestureHandlerDetectorShadowNode::layout` — the Fabric shadow node introduced in RNGH v3 for `GestureDetector`.

Downgrading to `react-native-gesture-handler@2.31.2` resolves the crash completely. The issue is reproduced on both iOS and Android.

## Error Logs

````
E0605 14:32:08.285396 1807298560 YogaLayoutableShadowNode.cpp:709] react_native_assert failure: YGNodeGetOwner(childYogaNode) == &yogaNode_
Assertion failed: (YGNodeGetOwner(childYogaNode) == &yogaNode_), function layout, file YogaLayoutableShadowNode.cpp, line 709.
Assertion failed: (YGNodeGetOwner(childYogaNode) == &yogaNode_), function layout, file YogaLayoutableShadowNode.cpp, line 709.
``` The issue is reproduced on both iOS and Android.

## Setup

```bash
npm install
cd ios && pod install && cd ..
npx react-native run-ios
````
