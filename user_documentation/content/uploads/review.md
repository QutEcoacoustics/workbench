---
title: Batch review
description: "Assign recordings to a {term:site} or {term:point}, check the recorder's UTC offset, and fix file warnings before confirming an upload."
weight: 80
---

1. In **Review**, open each sensor folder. Choose the **site** or **point** where
   those files were recorded. If it's missing from the list, create the
   location in the project and refresh Review.
2. Set the **UTC offset** to the time used by the **recorder's clock**. For
   example, if it stayed on UTC+10 all summer, choose `+10:00` even if local
   wall clocks moved forward. Check deployment notes if you are unsure.
3. Use **Recursive** only if the same location and offset apply to **every**
   folder below this one. Don't apply one setting to a whole drive containing
   different sensors.
4. Choose **Check changes**. Open any flagged folder to see the file and
   warning. If files need replacing or regrouping, choose **Upload more files**
   to return to the transfer stage.
5. Once the locations, times and file counts are correct, choose **Continue**
   and confirm. Files with errors may be left out; continuing is not a way to
   repair them.

Not sure about a warning? [Check what the file problem means](file-problems.md)
before confirming. Don't choose **Continue without checking changes** just to
get past a warning.
